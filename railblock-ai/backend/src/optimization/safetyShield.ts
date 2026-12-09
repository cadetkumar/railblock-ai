// src/optimization/safetyShield.ts

/**
 * Safety Shield – Phase 3.
 *
 * Re‑runs the Phase 2 FeasibilityService for every selected task/block
 * assignment in the optimized plan. This ensures the CP‑SAT solution
 * is still feasible under all real-world constraints before being
 * presented to operators.
 *
 * IMPORTANT: This safety shield does NOT approve or execute the plan.
 * All plans require human review and approval by a qualified railway
 * engineer before any actual block can be requested or actioned.
 *
 * NOTE: This is a prototype for SIH 2026. It does NOT constitute
 * official Indian Railways safety certification.
 */

import { FeasibilityService } from '../services/feasibility.service';
import type { OptimizationResult, SelectedBlockDetail } from './types';

export interface ShieldReport {
  passed: boolean;
  checksPassed: number;
  checksFailed: number;
  failedChecks: string[];
}

export async function runSafetyShield(result: OptimizationResult): Promise<ShieldReport> {
  let checksPassed = 0;
  let checksFailed = 0;
  const failedChecks: string[] = [];

  for (const block of result.selectedBlocks) {
    for (const task of block.tasks) {
      try {
        const feasibility = await FeasibilityService.evaluate(task.taskId, block.blockId);
        if (feasibility.feasible) {
          checksPassed++;
        } else {
          checksFailed++;
          (feasibility.reasons ?? []).forEach((reason: string) => {
            failedChecks.push(`Task ${task.taskId} / Block ${block.blockId}: ${reason}`);
          });
        }
      } catch (err) {
        checksFailed++;
        const message = err instanceof Error ? err.message : String(err);
        failedChecks.push(`Task ${task.taskId} / Block ${block.blockId}: Error – ${message}`);
      }
    }
  }

  return {
    passed: checksFailed === 0,
    checksPassed,
    checksFailed,
    failedChecks,
  };
}
