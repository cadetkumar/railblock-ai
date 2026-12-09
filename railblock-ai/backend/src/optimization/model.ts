// src/optimization/model.ts

/**
 * RailBlock AI — Phase 3
 * Pure TypeScript constraint model.
 *
 * Since there is no official OR-Tools npm package for Node.js, this module
 * implements a native constraint representation that feeds into the
 * NativeOptimizationEngine (branch-and-bound greedy with feasibility pruning).
 *
 * Decision variables:
 *   x[taskId][blockId]  =  boolean  (is task assigned to block?)
 *   z[blockId]          =  boolean  (is block used?)
 *
 * Hard constraints encoded in this module:
 *   1. Task uniqueness     — each task is assigned to at most one block
 *   2. Block capacity      — sum of task durations ≤ block durationMinutes
 *   3. Resource capacity   — concurrent task usage ≤ resource.capacity (per block)
 *   4. Overlapping blocks  — two blocks sharing the same track/section and
 *                            overlapping in time cannot both be selected
 *   5. Feasible pairs only — only (task, block) pairs in the opportunity list
 *                            are eligible for assignment
 */

import type { OptimizationInput, OptimizationOpportunity, OptimizationTask, OptimizationBlock } from './types';

export interface Assignment {
  taskId: string;
  blockId: string;
}

export interface ConstraintModel {
  /** All eligible (task, block) pairs from Phase 2 opportunities */
  eligiblePairs: OptimizationOpportunity[];
  /** Block duration caps (blockId → minutes) */
  blockDuration: Record<string, number>;
  /** Resource cap (resourceId → capacity) */
  resourceCapacity: Record<string, number>;
  /** Which tasks need which resources */
  taskResources: Record<string, string[]>;
  /** Incompatible block pairs (overlapping on same track/section) */
  incompatibleBlocks: Array<[string, string]>;
  /** Block start/end for overlap detection */
  blockWindows: Record<string, { start: number; end: number; trackId: string; sectionId: string }>;
}

/** Variable index maps used by extractSolution */
export interface ModelVariables {
  /** x[taskId][blockId] = variable index */
  x: Record<string, Record<string, number>>;
  /** z[blockId] = variable index */
  z: Record<string, number>;
}

export function buildConstraintModel(input: OptimizationInput): ConstraintModel {
  const excluded = new Set([
    ...(input.excludeTaskIds ?? []),
    ...(input.excludeBlockIds ?? []),
  ]);

  // Eligible (task, block) pairs from Phase 2 feasibility
  const eligiblePairs = input.opportunities.filter(
    (o) =>
      o.feasible &&
      !excluded.has(o.taskId) &&
      !excluded.has(o.blockId),
  );

  // Block duration map
  const blockDuration: Record<string, number> = {};
  const blockWindows: Record<string, { start: number; end: number; trackId: string; sectionId: string }> = {};
  for (const block of input.blocks) {
    if (excluded.has(block.blockId)) continue;
    blockDuration[block.blockId] = block.durationMinutes;
    blockWindows[block.blockId] = {
      start: block.startTime.getTime(),
      end: block.endTime.getTime(),
      trackId: block.trackId,
      sectionId: block.sectionId,
    };
  }

  // Resource capacity map
  const resourceCapacity: Record<string, number> = {};
  for (const resource of input.resources) {
    resourceCapacity[resource.resourceId] = resource.capacity;
  }

  // Task → required resources
  const taskResources: Record<string, string[]> = {};
  for (const task of input.tasks) {
    if (excluded.has(task.taskId)) continue;
    taskResources[task.taskId] = task.requiredResourceIds ?? [];
  }

  // Incompatible block pairs (same track/section, overlapping windows)
  const blockList = input.blocks.filter((b) => !excluded.has(b.blockId));
  const incompatibleBlocks: Array<[string, string]> = [];
  for (let i = 0; i < blockList.length; i++) {
    const b1 = blockList[i];
    for (let j = i + 1; j < blockList.length; j++) {
      const b2 = blockList[j];
      if (b1.trackId !== b2.trackId || b1.sectionId !== b2.sectionId) continue;
      const overlaps = b1.startTime < b2.endTime && b1.endTime > b2.startTime;
      if (overlaps) {
        incompatibleBlocks.push([b1.blockId, b2.blockId]);
      }
    }
  }

  return { eligiblePairs, blockDuration, resourceCapacity, taskResources, incompatibleBlocks, blockWindows };
}

/**
 * Validates that a set of assignments satisfies all hard constraints.
 * Returns an array of violated constraint descriptions, or an empty array if valid.
 */
export function validateAssignments(
  assignments: Assignment[],
  model: ConstraintModel,
  taskMap: Record<string, OptimizationTask>,
): string[] {
  const violations: string[] = [];

  // 1. Task uniqueness
  const taskBlockCount: Record<string, number> = {};
  for (const a of assignments) {
    taskBlockCount[a.taskId] = (taskBlockCount[a.taskId] ?? 0) + 1;
    if (taskBlockCount[a.taskId] > 1) {
      violations.push(`Task ${a.taskId} assigned to more than one block`);
    }
  }

  // 2. Block capacity
  const blockUsedMinutes: Record<string, number> = {};
  for (const a of assignments) {
    const task = taskMap[a.taskId];
    if (!task) continue;
    blockUsedMinutes[a.blockId] = (blockUsedMinutes[a.blockId] ?? 0) + task.estimatedDurationMinutes;
  }
  for (const [blockId, used] of Object.entries(blockUsedMinutes)) {
    const cap = model.blockDuration[blockId] ?? 0;
    if (used > cap) {
      violations.push(`Block ${blockId} over capacity: ${used} > ${cap} minutes`);
    }
  }

  // 3. Resource capacity
  const blockResourceUsage: Record<string, Record<string, number>> = {};
  for (const a of assignments) {
    const resourceIds = model.taskResources[a.taskId] ?? [];
    for (const rId of resourceIds) {
      if (!blockResourceUsage[a.blockId]) blockResourceUsage[a.blockId] = {};
      blockResourceUsage[a.blockId][rId] = (blockResourceUsage[a.blockId][rId] ?? 0) + 1;
    }
  }
  for (const [blockId, rUsage] of Object.entries(blockResourceUsage)) {
    for (const [rId, count] of Object.entries(rUsage)) {
      const cap = model.resourceCapacity[rId] ?? Infinity;
      if (count > cap) {
        violations.push(`Resource ${rId} over capacity in block ${blockId}: ${count} > ${cap}`);
      }
    }
  }

  // 4. Incompatible blocks
  const usedBlocks = new Set(assignments.map((a) => a.blockId));
  for (const [b1, b2] of model.incompatibleBlocks) {
    if (usedBlocks.has(b1) && usedBlocks.has(b2)) {
      violations.push(`Blocks ${b1} and ${b2} are incompatible (same track/section overlap)`);
    }
  }

  return violations;
}
