import { AiRiskService } from '../ai/aiRisk.service.js';
// src/services/optimization.service.ts

/**
 * RailBlock AI — Phase 3
 * Optimization Service.
 *
 * Orchestrates the full optimization pipeline:
 *   1. Load eligible tasks, blocks, resources from MongoDB.
 *   2. Run Phase 2 feasibility for all (task, block) pairs to build opportunities.
 *   3. Build OptimizationInput and invoke the CP‑SAT engine.
 *   4. Run the safety shield post-solve.
 *   5. Persist the result to MongoDB (optimizationRuns).
 *   6. Return the typed OptimizationResult.
 *
 * Also exposes a baseline heuristic method for comparison.
 *
 * SAFETY DISCLAIMER:
 *   - This service never approves or executes any block.
 *   - All output requires human review by a qualified railway engineer.
 *   - This is a prototype for SIH 2026 and is NOT certified by Indian Railways.
 */

import { MaintenanceTask } from '../models/MaintenanceTask.js';
import { BlockWindow } from '../models/BlockWindow.js';
import { Resource } from '../models/Resource.js';
import { OptimizationRun } from '../models/optimizationRun.js';
import { ELIGIBLE_BLOCK_STATUSES, ELIGIBLE_TASK_STATUSES } from '../constants/phase2.constants.js';
import { FeasibilityService } from './feasibility.service.js';
import { PriorityEngine } from './risk.service.js';
import { CpSatOptimizationEngine } from '../optimization/cpSatEngine.js';
import { BaselineEngine } from '../optimization/baselineEngine.js';
import { runSafetyShield } from '../optimization/safetyShield.js';
import { optimizerConfig } from '../config/optimizer.js';
import type {
  OptimizationInput,
  OptimizationResult,
  OptimizationOpportunity,
  OptimizationWeights,
} from '../optimization/types.js';

export interface OptimizationRunRequest {
  /** Optional weight overrides */
  weights?: Partial<OptimizationWeights>;
  /** ISO date strings to filter blocks */
  startTime?: string;
  endTime?: string;
  /** Hard limit on tasks/blocks considered */
  maxTasks?: number;
  maxBlocks?: number;
  /** Custom time limit in seconds */
  timeLimitSeconds?: number;
  /** Scenario: exclude specific task or block IDs */
  excludeTaskIds?: string[];
  excludeBlockIds?: string[];
  /** If true, run baseline heuristic instead of CP‑SAT */
  baselineOnly?: boolean;
  /** If true, apply AI-enhanced priority via AI Risk Prediction Engine */
  aiMode?: boolean;
}

export class OptimizationService {
  // ── Input Builder ─────────────────────────────────────────────────────────

  private static async buildInput(request: OptimizationRunRequest): Promise<OptimizationInput> {
    const maxTasks = request.maxTasks ?? optimizerConfig.maxTasks;
    const maxBlocks = request.maxBlocks ?? optimizerConfig.maxBlocks;

    // 1. Load eligible tasks
    const taskDocs = await MaintenanceTask.find({
      status: { $in: ELIGIBLE_TASK_STATUSES },
    })
      .limit(maxTasks)
      .lean()
      .exec();

    // 2. Load eligible blocks (filtered by planning horizon if provided)
    const blockQuery: Record<string, unknown> = {
      status: { $in: ELIGIBLE_BLOCK_STATUSES },
      available: true,
    };
    if (request.startTime) blockQuery.startTime = { $gte: new Date(request.startTime) };
    if (request.endTime) blockQuery.endTime = { $lte: new Date(request.endTime) };

    const blockDocs = await BlockWindow.find(blockQuery).limit(maxBlocks).lean().exec();

    // 3. Load available resources
    const resourceDocs = await Resource.find({ status: 'AVAILABLE' }).lean().exec();

    // 4. Build (task, block) feasibility opportunities – run Phase 2 checks
    //    We run feasibility for all combinations in parallel (batched).
    
    let aiScores: Record<string, number> | undefined = undefined;
    if (request.aiMode) {
      try {
        const predictions = await AiRiskService.predictBatch(taskDocs.map(t => t.taskId));
        aiScores = {};
        for (const p of predictions) {
          if (p.taskId) {
            aiScores[p.taskId] = p.riskScore;
          }
        }
      } catch (err) {
        console.error('[OptimizationService] Failed to fetch AI predictions:', err);
        // fallback to deterministic
      }
    }

    const opportunities: OptimizationOpportunity[] = [];
const BATCH = 20;

    for (let t = 0; t < taskDocs.length; t += BATCH) {
      const taskBatch = taskDocs.slice(t, t + BATCH);
      await Promise.all(
        taskBatch.map(async (task) => {
          await Promise.all(
            blockDocs.map(async (block) => {
              try {
                const result = await FeasibilityService.evaluate(task.taskId, block.blockId);
                if (result.feasible) {
                  const [pr] = await PriorityEngine.computeMany([task.taskId], aiScores);
                  opportunities.push({
                    blockId: block.blockId,
                    taskId: task.taskId,
                    feasible: true,
                    priorityScore: pr?.priorityScore ?? 0,
                  });
                }
              } catch {
                // Skip infeasible or errored pairs
              }
            }),
          );
        }),
      );
    }

    // 5. Merge weights
    const weights: OptimizationWeights = {
      ...optimizerConfig.weights,
      ...(request.weights ?? {}),
    };

    return {
      tasks: taskDocs.map((t) => ({
        taskId: t.taskId,
        department: t.department,
        requiredBlockType: t.requiredBlockType,
        estimatedDurationMinutes: t.estimatedDurationMinutes,
        minimumDurationMinutes: t.minimumDurationMinutes,
        maximumDurationMinutes: t.maximumDurationMinutes,
        safetyCritical: t.safetyCritical,
        severity: t.severity,
        assetCriticality: t.assetCriticality,
        sectionId: t.sectionId,
        trackId: t.trackId,
        workZoneId: t.workZoneId,
        preferredStartTime: t.preferredStartTime,
        preferredEndTime: t.preferredEndTime,
        powerIsolationRequired: t.powerIsolationRequired,
        trackIsolationRequired: t.trackIsolationRequired,
      })),
      blocks: blockDocs.map((b) => ({
        blockId: b.blockId,
        sectionId: b.sectionId,
        trackId: b.trackId,
        startTime: new Date(b.startTime),
        endTime: new Date(b.endTime),
        durationMinutes: b.durationMinutes,
        blockType: b.blockType,
        powerAvailable: b.powerAvailable,
        available: b.available,
        status: b.status,
        source: b.source,
      })),
      resources: resourceDocs.map((r) => ({
        resourceId: r.resourceId,
        type: r.resourceType,
        capacity: r.capacity,
        sectionId: r.sectionId,
        department: r.department,
        status: r.status,
        availableFrom: new Date(r.availableFrom),
        availableUntil: new Date(r.availableUntil),
      })),
      opportunities,
      weights,
      timeLimitSeconds: request.timeLimitSeconds ?? optimizerConfig.timeLimitSeconds,
      excludeTaskIds: request.excludeTaskIds ?? [],
      excludeBlockIds: request.excludeBlockIds ?? [],
    };
  }

  // ── Run Optimization ──────────────────────────────────────────────────────

  static async runOptimization(request: OptimizationRunRequest): Promise<OptimizationResult> {
    const input = await OptimizationService.buildInput(request);

    const engine = request.baselineOnly
      ? new BaselineEngine()
      : new CpSatOptimizationEngine();

    let result = await engine.solve(input);

    // Safety shield
    const shield = await runSafetyShield(result);
    result = {
      ...result,
      safetyShield: shield,
    };

    // Persist
    await OptimizationRun.create({
      ...result,
    });

    return result;
  }

  // ── Run Baseline ──────────────────────────────────────────────────────────

  static async runBaseline(request: OptimizationRunRequest): Promise<OptimizationResult> {
    return OptimizationService.runOptimization({ ...request, baselineOnly: true });
  }

  // ── Get By ID ─────────────────────────────────────────────────────────────

  static async getById(optimizationId: string): Promise<OptimizationResult | null> {
    const doc = await OptimizationRun.findOne({ optimizationId }).lean().exec();
    return doc as OptimizationResult | null;
  }
}
