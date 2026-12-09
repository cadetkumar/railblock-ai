import { BlockWindow, type IBlockWindowDocument } from '../models/BlockWindow.js';
import { MaintenanceTask, type IMaintenanceTaskDocument } from '../models/MaintenanceTask.js';
import { ELIGIBLE_BLOCK_STATUSES, ELIGIBLE_TASK_STATUSES, OPPORTUNITY_WEIGHTS } from '../constants/phase2.constants.js';
import { FeasibilityService } from './feasibility.service.js';
import { PriorityEngine } from './risk.service.js'; // existing priority engine
import type { OpportunityResult, FeasibilityResult, PriorityResult } from '../types/priority.js';

/**
 * Block‑Opportunity Service – evaluates how many tasks can be served by a block
 * and produces an overall opportunity score.
 *
 * Scoring (prototype):
 *   - Sum the priority scores of all **feasible** tasks.
 *   - Divide by the maximum possible score (`eligibleTasks.length * 100`).
 *   - Multiply by 100 to get a 0‑100 percentage.
 *   - The `OPPORTUNITY_WEIGHTS` constants are present for future extensions but
 *     are not used in this simple implementation.
 */
export class OpportunityService {
  /** Main entry point – evaluate a block and return an OpportunityResult */
  static async evaluateBlock(blockId: string): Promise<OpportunityResult> {
    // Load block (must be eligible)
    const block = await BlockWindow.findOne({
      blockId,
      status: { $in: ELIGIBLE_BLOCK_STATUSES },
    }).exec();
    if (!block) {
      throw new Error(`Block ${blockId} not found or not eligible`);
    }

    // Load all eligible tasks
    const tasks = await MaintenanceTask.find({
      status: { $in: ELIGIBLE_TASK_STATUSES },
    }).exec();

    const totalTasks = tasks.length;
    if (totalTasks === 0) {
      return {
        blockId,
        feasibleTaskCount: 0,
        totalTasksConsidered: 0,
        opportunityScore: 0,
        tasks: [],
      };
    }

    // Evaluate feasibility for each task (parallel)
    const feasibilityPromises = tasks.map((t) =>
      FeasibilityService.evaluate(t.taskId, blockId).then((res) => ({ task: t, res })),
    );
    const results = await Promise.all(feasibilityPromises);

    // Filter feasible tasks and compute priority scores
    const feasible = results.filter((r) => r.res.feasible);
    const feasibleTaskCount = feasible.length;

    // Get priority scores for feasible tasks using the existing PriorityService
    const priorityMap: Record<string, PriorityResult> = {};
    if (feasibleTaskCount > 0) {
      const priorityResults = await PriorityEngine.computeMany(
        feasible.map((r) => r.task.taskId),
      );
      for (const pr of priorityResults) {
        priorityMap[pr.taskId] = pr;
      }
    }

    const sumPriority = feasible.reduce((sum, r) => {
      const pr = priorityMap[r.task.taskId];
      return sum + (pr?.priorityScore ?? 0);
    }, 0);

    const maxPossible = totalTasks * 100; // each task could score 100 at best
    const opportunityScore = Math.round((sumPriority / maxPossible) * 100);

    // Build detailed task list (optional) – include feasibility and priority data
    const detailedTasks = feasible.map((r) => {
      const pr = priorityMap[r.task.taskId];
      return {
        taskId: r.task.taskId,
        feasible: r.res.feasible,
        feasibilityChecks: r.res.checks,
        priorityScore: pr?.priorityScore ?? 0,
        priorityLevel: pr?.priorityLevel ?? 'LOW',
      } as FeasibilityResult; // shape matches FeasibilityResult for simplicity
    });

    return {
      blockId,
      feasibleTaskCount,
      totalTasksConsidered: totalTasks,
      opportunityScore,
      tasks: detailedTasks,
    };
  }
}
