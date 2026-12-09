// src/optimization/objective.ts

/**
 * Objective scoring helpers for the native optimizer.
 *
 * These functions compute the weighted score for a given (task, block) pair
 * and the overall objective for an assignment set. They are used by both
 * the NativeOptimizationEngine and the BaselineEngine.
 */

import type { OptimizationInput, OptimizationOpportunity, OptimizationTask, OptimizationBlock, OptimizationWeights } from './types';

/**
 * Compute the weighted objective score for a single (task, block, opportunity) triple.
 */
export function pairScore(
  task: OptimizationTask,
  block: OptimizationBlock,
  opp: OptimizationOpportunity,
  weights: OptimizationWeights,
): number {
  const bufferFrac = Math.max(
    0,
    (block.durationMinutes - task.estimatedDurationMinutes) / block.durationMinutes,
  );
  return (
    weights.priority * (opp.priorityScore / 100) +
    weights.criticalCoverage * (task.safetyCritical ? 1 : 0) +
    weights.assetCriticality * (task.assetCriticality / 10) +
    weights.robustnessWeight * bufferFrac -
    weights.unusedCapacityPenalty * bufferFrac
  );
}

/**
 * Compute the total objective score for a set of assignments.
 */
export function totalObjective(
  assignments: Array<{ taskId: string; blockId: string }>,
  input: OptimizationInput,
): number {
  const { tasks, blocks, opportunities, weights } = input;
  const taskMap = Object.fromEntries(tasks.map((t) => [t.taskId, t]));
  const blockMap = Object.fromEntries(blocks.map((b) => [b.blockId, b]));

  let score = 0;
  for (const a of assignments) {
    const task = taskMap[a.taskId];
    const block = blockMap[a.blockId];
    const opp = opportunities.find((o) => o.taskId === a.taskId && o.blockId === a.blockId);
    if (task && block && opp) {
      score += pairScore(task, block, opp, weights);
    }
  }
  // Block count penalty
  const uniqueBlocks = new Set(assignments.map((a) => a.blockId)).size;
  score -= weights.blockCountPenalty * uniqueBlocks;

  return Math.round(score * 1000) / 1000;
}
