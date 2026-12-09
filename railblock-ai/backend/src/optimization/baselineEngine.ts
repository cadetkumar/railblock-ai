// src/optimization/baselineEngine.ts

/**
 * Greedy baseline heuristic.
 *
 * Tie-breaking rule: prioritise higher priority score, then earlier block start time.
 *
 * This gives a fast, deterministic lower-bound plan that the CP‑SAT optimizer
 * is compared against. It does NOT use the solver – it simply greedily assigns
 * the highest-priority feasible task to each block in start-time order.
 */

import type { OptimizationEngine } from './engine';
import type { OptimizationInput, OptimizationResult } from './types';
import { extractSolution } from './solution';

export class BaselineEngine implements OptimizationEngine {
  async solve(input: OptimizationInput): Promise<OptimizationResult> {
    const { tasks, blocks, opportunities } = input;

    // Sort blocks by start time ascending
    const sortedBlocks = [...blocks].sort(
      (a, b) => a.startTime.getTime() - b.startTime.getTime(),
    );

    // Sort opportunities: highest priorityScore first, then earliest block start
    const sortedOpps = [...opportunities]
      .filter((o) => o.feasible)
      .filter((o) => !input.excludeTaskIds?.includes(o.taskId))
      .filter((o) => !input.excludeBlockIds?.includes(o.blockId))
      .sort((a, b) => {
        if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
        const bBlock = blocks.find((bl) => bl.blockId === b.blockId);
        const aBlock = blocks.find((bl) => bl.blockId === a.blockId);
        return (aBlock?.startTime.getTime() ?? 0) - (bBlock?.startTime.getTime() ?? 0);
      });

    // Greedy assignment
    const assignedTaskIds = new Set<string>();
    const blockUsedMinutes: Record<string, number> = {};
    const assignments: Record<string, Record<string, boolean>> = {}; // x[t][b]

    for (const opp of sortedOpps) {
      if (assignedTaskIds.has(opp.taskId)) continue;

      const task = tasks.find((t) => t.taskId === opp.taskId);
      const block = sortedBlocks.find((b) => b.blockId === opp.blockId);
      if (!task || !block) continue;

      const usedMinutes = blockUsedMinutes[block.blockId] ?? 0;
      if (usedMinutes + task.estimatedDurationMinutes <= block.durationMinutes) {
        // Assign
        if (!assignments[task.taskId]) assignments[task.taskId] = {};
        assignments[task.taskId][block.blockId] = true;
        blockUsedMinutes[block.blockId] = usedMinutes + task.estimatedDurationMinutes;
        assignedTaskIds.add(task.taskId);
      }
    }

    // Build fake var maps for extractSolution reuse
    const x: Record<string, Record<string, number>> = {};
    const z: Record<string, number> = {};
    // Assign integer indices (we use a simple numeric proxy)
    let idx = 0;
    const valueMap: Record<number, number> = {};

    for (const task of tasks) {
      x[task.taskId] = {};
      for (const block of blocks) {
        const assigned = assignments[task.taskId]?.[block.blockId] ? 1 : 0;
        x[task.taskId][block.blockId] = idx;
        valueMap[idx] = assigned;
        idx++;
      }
    }
    for (const block of blocks) {
      z[block.blockId] = idx;
      const used = Object.values(assignments).some((m) => m[block.blockId]) ? 1 : 0;
      valueMap[idx] = used;
      idx++;
    }

    const fakeSolver = { value: (i: number) => valueMap[i] ?? 0 };
    const status = assignedTaskIds.size > 0 ? 'FEASIBLE' : 'INFEASIBLE';

    return extractSolution({ input, vars: { x, z }, solver: fakeSolver, status, runtimeMs: 0 });
  }
}
