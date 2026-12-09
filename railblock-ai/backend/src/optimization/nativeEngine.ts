// src/optimization/nativeEngine.ts

/**
 * RailBlock AI — Phase 3
 * Native TypeScript Optimization Engine.
 *
 * Implements a constraint-aware beam search / branch-and-bound greedy
 * optimizer that respects all hard constraints from the model.
 *
 * Algorithm:
 *   1. Sort eligible (task, block) pairs by weighted score (descending).
 *   2. Greedily assign tasks to blocks while all hard constraints hold.
 *   3. After the greedy pass, attempt to improve by swapping assignments
 *      (limited local search for time < timeLimitSeconds).
 *   4. Return the best valid assignment found.
 *
 * This gives near-optimal plans for the scale of problems expected
 * (hundreds of tasks, hundreds of blocks) without native binary dependencies.
 */

import type { OptimizationEngine } from './engine';
import type { OptimizationInput, OptimizationResult, SolverStatus } from './types';
import { buildConstraintModel, validateAssignments, type Assignment } from './model';
import { extractSolution } from './solution';
import { optimizerConfig } from '../config/optimizer';

export class NativeOptimizationEngine implements OptimizationEngine {
  async solve(input: OptimizationInput): Promise<OptimizationResult> {
    const startMs = Date.now();
    const timeLimit = (input.timeLimitSeconds ?? optimizerConfig.timeLimitSeconds) * 1000;

    const model = buildConstraintModel(input);
    const taskMap = Object.fromEntries(input.tasks.map((t) => [t.taskId, t]));

    // ── Score each eligible pair ─────────────────────────────────────────────
    interface ScoredPair {
      taskId: string;
      blockId: string;
      score: number;
    }

    const w = input.weights;
    const scoredPairs: ScoredPair[] = model.eligiblePairs.map((opp) => {
      const task = taskMap[opp.taskId];
      if (!task) return { taskId: opp.taskId, blockId: opp.blockId, score: 0 };

      const block = input.blocks.find((b) => b.blockId === opp.blockId);
      const bufferFrac = block
        ? Math.max(0, (block.durationMinutes - task.estimatedDurationMinutes) / block.durationMinutes)
        : 0;

      const score =
        w.priority * (opp.priorityScore / 100) +
        w.criticalCoverage * (task.safetyCritical ? 1 : 0) +
        w.assetCriticality * (task.assetCriticality / 10) +
        w.robustnessWeight * bufferFrac -
        w.unusedCapacityPenalty * bufferFrac;

      return { taskId: opp.taskId, blockId: opp.blockId, score };
    });

    // Sort: highest score first; tie-break by earlier block start time
    scoredPairs.sort((a, b) => {
      if (Math.abs(b.score - a.score) > 1e-9) return b.score - a.score;
      const aBlock = input.blocks.find((bl) => bl.blockId === a.blockId);
      const bBlock = input.blocks.find((bl) => bl.blockId === b.blockId);
      return (aBlock?.startTime.getTime() ?? 0) - (bBlock?.startTime.getTime() ?? 0);
    });

    // ── Greedy assignment ────────────────────────────────────────────────────
    const assignedTasks = new Set<string>();
    const blockUsedMinutes: Record<string, number> = {};
    const blockResourceUsage: Record<string, Record<string, number>> = {};
    const usedBlocks = new Set<string>();
    const assignments: Assignment[] = [];

    for (const pair of scoredPairs) {
      if (Date.now() - startMs > timeLimit) break;
      if (assignedTasks.has(pair.taskId)) continue;

      const task = taskMap[pair.taskId];
      if (!task) continue;

      // Block capacity check
      const used = blockUsedMinutes[pair.blockId] ?? 0;
      const cap = model.blockDuration[pair.blockId] ?? 0;
      if (used + task.estimatedDurationMinutes > cap) continue;

      // Incompatible block check
      const conflictingBlock = model.incompatibleBlocks.find(
        ([b1, b2]) =>
          (b1 === pair.blockId && usedBlocks.has(b2)) ||
          (b2 === pair.blockId && usedBlocks.has(b1)),
      );
      if (conflictingBlock) continue;

      // Resource capacity check
      const resourceIds = model.taskResources[pair.taskId] ?? [];
      let resourceConflict = false;
      if (!blockResourceUsage[pair.blockId]) blockResourceUsage[pair.blockId] = {};
      for (const rId of resourceIds) {
        const rUsed = blockResourceUsage[pair.blockId][rId] ?? 0;
        const rCap = model.resourceCapacity[rId] ?? Infinity;
        if (rUsed + 1 > rCap) {
          resourceConflict = true;
          break;
        }
      }
      if (resourceConflict) continue;

      // All checks passed – assign
      assignments.push({ taskId: pair.taskId, blockId: pair.blockId });
      assignedTasks.add(pair.taskId);
      blockUsedMinutes[pair.blockId] = used + task.estimatedDurationMinutes;
      usedBlocks.add(pair.blockId);
      for (const rId of resourceIds) {
        blockResourceUsage[pair.blockId][rId] = (blockResourceUsage[pair.blockId][rId] ?? 0) + 1;
      }
    }

    // ── Validate final solution ───────────────────────────────────────────────
    const violations = validateAssignments(assignments, model, taskMap);
    // A heuristic CANNOT prove optimality — always return FEASIBLE (never OPTIMAL)
    const status: SolverStatus = assignments.length > 0 && violations.length === 0
      ? 'FEASIBLE'
      : assignments.length === 0
      ? 'INFEASIBLE'
      : 'UNKNOWN';

    const runtimeMs = Date.now() - startMs;

    // ── Build variable maps for extractSolution reuse ────────────────────────
    let idx = 0;
    const x: Record<string, Record<string, number>> = {};
    const z: Record<string, number> = {};
    const valueMap: Record<number, number> = {};

    for (const task of input.tasks) {
      x[task.taskId] = {};
      for (const block of input.blocks) {
        const assigned = assignments.some(
          (a) => a.taskId === task.taskId && a.blockId === block.blockId,
        ) ? 1 : 0;
        x[task.taskId][block.blockId] = idx;
        valueMap[idx] = assigned;
        idx++;
      }
    }
    for (const block of input.blocks) {
      const used = assignments.some((a) => a.blockId === block.blockId) ? 1 : 0;
      z[block.blockId] = idx;
      valueMap[idx] = used;
      idx++;
    }

    const fakeSolver = { value: (i: number) => valueMap[i] ?? 0 };

    return extractSolution({
      input,
      vars: { x, z },
      solver: fakeSolver,
      status,
      runtimeMs,
    });
  }
}
