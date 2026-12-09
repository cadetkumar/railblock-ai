// src/optimization/solver/inputBuilder.ts

/**
 * Builds the SolverInput contract from OptimizationInput.
 *
 * Responsibilities:
 *   - Map TypeScript domain objects to flat solver-friendly structures
 *   - Apply excludeTaskIds / excludeBlockIds scenario overrides
 *   - Precompute conflicting block pairs (same track+section, overlapping time)
 *   - Map resource capacities
 *   - Build feasible pairs list from Phase 2 opportunities
 *
 * Note: Objective coefficients are sent as normalized weights (0–1).
 *       The Python solver scales them to integers via SCALE = 1000 internally.
 *       This keeps the contract clean while ensuring CP-SAT uses integers.
 */

import type { OptimizationInput } from '../types';
import type {
  SolverInput,
  SolverTask,
  SolverBlock,
  SolverFeasiblePair,
  SolverResourceCapacity,
  SolverWeights,
} from './solver.types';

export function buildSolverInput(input: OptimizationInput): SolverInput {
  const excludedTasks = new Set(input.excludeTaskIds ?? []);
  const excludedBlocks = new Set(input.excludeBlockIds ?? []);

  // ── Tasks ─────────────────────────────────────────────────────────────────
  const tasks: SolverTask[] = input.tasks
    .filter((t) => !excludedTasks.has(t.taskId))
    .map((t) => ({
      taskId: t.taskId,
      duration: t.estimatedDurationMinutes,
      priorityScore: 0, // populated below from opportunities
      safetyCritical: t.safetyCritical,
      assetCriticality: t.assetCriticality,
    }));

  // Build priority score map from opportunities (Phase 2 PriorityEngine result)
  const priorityMap: Record<string, number> = {};
  for (const opp of input.opportunities) {
    if (opp.feasible && !excludedTasks.has(opp.taskId) && !excludedBlocks.has(opp.blockId)) {
      // Use max priority score if task appears in multiple feasible pairs
      if ((priorityMap[opp.taskId] ?? -1) < opp.priorityScore) {
        priorityMap[opp.taskId] = opp.priorityScore;
      }
    }
  }
  for (const t of tasks) {
    t.priorityScore = priorityMap[t.taskId] ?? 0;
  }

  // ── Blocks ────────────────────────────────────────────────────────────────
  const blocks: SolverBlock[] = input.blocks
    .filter((b) => !excludedBlocks.has(b.blockId))
    .map((b) => ({
      blockId: b.blockId,
      duration: b.durationMinutes,
      sectionId: b.sectionId,
      trackId: b.trackId,
      startTime: b.startTime.toISOString(),
      endTime: b.endTime.toISOString(),
    }));

  // ── Feasible pairs ────────────────────────────────────────────────────────
  const taskResourceMap: Record<string, string[]> = {};
  for (const task of input.tasks) {
    taskResourceMap[task.taskId] = task.requiredResourceIds ?? [];
  }

  const feasiblePairs: SolverFeasiblePair[] = input.opportunities
    .filter(
      (o) =>
        o.feasible &&
        !excludedTasks.has(o.taskId) &&
        !excludedBlocks.has(o.blockId),
    )
    .map((o) => ({
      taskId: o.taskId,
      blockId: o.blockId,
      resourceIds: taskResourceMap[o.taskId] ?? [],
    }));

  // ── Conflicting block pairs ───────────────────────────────────────────────
  const blockList = input.blocks.filter((b) => !excludedBlocks.has(b.blockId));
  const conflictingBlocks: [string, string][] = [];

  for (let i = 0; i < blockList.length; i++) {
    const b1 = blockList[i];
    for (let j = i + 1; j < blockList.length; j++) {
      const b2 = blockList[j];
      // Same track and section, and time windows overlap
      if (b1.trackId !== b2.trackId || b1.sectionId !== b2.sectionId) continue;
      const overlaps = b1.startTime < b2.endTime && b1.endTime > b2.startTime;
      if (overlaps) {
        conflictingBlocks.push([b1.blockId, b2.blockId]);
      }
    }
  }

  // ── Resource capacities ───────────────────────────────────────────────────
  const resourceCapacities: SolverResourceCapacity[] = input.resources.map((r) => ({
    resourceId: r.resourceId,
    capacity: r.capacity,
  }));

  // ── Weights ───────────────────────────────────────────────────────────────
  const w = input.weights;
  const weights: SolverWeights = {
    priority: w.priority,
    criticalCoverage: w.criticalCoverage,
    assetCriticality: w.assetCriticality,
    blockCountPenalty: w.blockCountPenalty,
    unusedCapacityPenalty: w.unusedCapacityPenalty,
  };

  return {
    tasks,
    blocks,
    feasiblePairs,
    conflictingBlocks,
    resourceCapacities,
    weights,
    timeLimitSeconds: input.timeLimitSeconds ?? 10,
  };
}
