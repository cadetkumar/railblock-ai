// src/optimization/solution.ts

/**
 * Extracts the optimization result from the CP‑SAT solution.
 *
 * Reads the boolean values of x[t][b] and z[b] variables, assembles the
 * selected blocks, computes utilization, coverage metrics and builds the
 * full OptimizationResult.
 */

import { v4 as uuidv4 } from 'uuid';
import type { OptimizationInput, OptimizationResult, SelectedBlockDetail, SolverStatus } from './types';
import type { ModelVariables } from './model';

interface ExtractParams {
  input: OptimizationInput;
  vars: ModelVariables;
  solver: any; // CP‑SAT solver instance or value-map mock
  status: SolverStatus;
  runtimeMs: number;
  solverMeta?: OptimizationResult['solver'];
}

export function extractSolution({
  input,
  vars,
  solver,
  status,
  runtimeMs,
  solverMeta,
}: ExtractParams): OptimizationResult {
  const { x, z } = vars;
  const { tasks, blocks, opportunities, weights } = input;

  const selectedBlocks: SelectedBlockDetail[] = [];
  const scheduledTaskIds = new Set<string>();

  if (status === 'OPTIMAL' || status === 'FEASIBLE') {
    for (const block of blocks) {
      if (!z[block.blockId]) continue;
      const blockUsed = solver.value(z[block.blockId]) === 1;
      if (!blockUsed) continue;

      const assignedTasks: SelectedBlockDetail['tasks'] = [];
      let totalDuration = 0;

      for (const task of tasks) {
        const varIdx = x[task.taskId]?.[block.blockId];
        if (varIdx === undefined) continue;
        const assigned = solver.value(varIdx) === 1;
        if (!assigned) continue;

        const opp = opportunities.find(
          (o) => o.taskId === task.taskId && o.blockId === block.blockId,
        );
        assignedTasks.push({
          taskId: task.taskId,
          department: task.department,
          priorityScore: opp?.priorityScore ?? 0,
          safetyCritical: task.safetyCritical,
        });
        totalDuration += task.estimatedDurationMinutes;
        scheduledTaskIds.add(task.taskId);
      }

      if (assignedTasks.length === 0) continue;

      const buffer = block.durationMinutes - totalDuration;
      const utilization = Math.round((totalDuration / block.durationMinutes) * 100);

      selectedBlocks.push({
        blockId: block.blockId,
        sectionId: block.sectionId,
        trackId: block.trackId,
        startTime: block.startTime.toISOString(),
        endTime: block.endTime.toISOString(),
        durationMinutes: block.durationMinutes,
        tasks: assignedTasks,
        totalTaskDurationMinutes: totalDuration,
        bufferMinutes: Math.max(0, buffer),
        utilizationPercent: utilization,
      });
    }
  }

  // ── Metrics ──────────────────────────────────────────────────────────────
  const criticalTasks = tasks.filter((t) => t.safetyCritical);
  const scheduledCritical = criticalTasks.filter((t) => scheduledTaskIds.has(t.taskId));
  const coveredDepts = Array.from(
    new Set(selectedBlocks.flatMap((b) => b.tasks.map((t) => t.department))),
  );
  const multiDeptBlocks = selectedBlocks.filter(
    (b) => new Set(b.tasks.map((t) => t.department)).size > 1,
  ).length;

  const unscheduled = tasks
    .filter((t) => !scheduledTaskIds.has(t.taskId))
    .map((t) => ({
      taskId: t.taskId,
      reason:
        status === 'INFEASIBLE'
          ? 'No feasible solution found'
          : 'No compatible block available or resource conflict',
    }));

  const criticalCoverage =
    criticalTasks.length > 0
      ? Math.round((scheduledCritical.length / criticalTasks.length) * 100)
      : 100;

  // Approximate objective score (normalised to 0–100)
  const objectiveScore = selectedBlocks.reduce((sum, b) => {
    const taskScores = b.tasks.map((t) => t.priorityScore).reduce((a, c) => a + c, 0);
    return sum + taskScores;
  }, 0);

  // ── Planning horizon ─────────────────────────────────────────────────────
  let horizonStart = new Date();
  let horizonEnd = new Date();
  if (blocks.length > 0) {
    horizonStart = new Date(Math.min(...blocks.map((b) => b.startTime.getTime())));
    horizonEnd = new Date(Math.max(...blocks.map((b) => b.endTime.getTime())));
  }

  // ── Explanation ──────────────────────────────────────────────────────────
  const keyReasons: string[] = [];
  const backendLabel = solverMeta?.backend === 'OR_TOOLS_CP_SAT'
    ? 'CP-SAT solver'
    : solverMeta?.backend === 'NATIVE_FALLBACK'
    ? 'Native heuristic (fallback)'
    : 'Heuristic optimizer';

  if (status === 'OPTIMAL') keyReasons.push(`${backendLabel} proved this plan is globally optimal within the time limit.`);
  if (status === 'FEASIBLE') keyReasons.push(`${backendLabel} found a feasible plan; optimality was not proven within the time limit.`);
  if (status === 'INFEASIBLE') keyReasons.push('No feasible assignment exists under the current constraints.');
  if (status === 'UNKNOWN') keyReasons.push(`${backendLabel} could not determine feasibility within the time limit.`);
  keyReasons.push(`${scheduledTaskIds.size} of ${tasks.length} tasks scheduled.`);
  keyReasons.push(`${coveredDepts.length} department(s) covered: ${coveredDepts.join(', ')}.`);
  if (criticalCoverage < 100)
    keyReasons.push(`Safety-critical task coverage: ${criticalCoverage}%.`);

  return {
    optimizationId: uuidv4(),
    status,
    planningHorizon: {
      startTime: horizonStart.toISOString(),
      endTime: horizonEnd.toISOString(),
    },
    objective: {
      score: objectiveScore,
      weights,
    },
    selectedBlocks,
    metrics: {
      tasksConsidered: tasks.length,
      tasksScheduled: scheduledTaskIds.size,
      criticalTasksConsidered: criticalTasks.length,
      criticalTasksScheduled: scheduledCritical.length,
      criticalTaskCoveragePercent: criticalCoverage,
      blocksConsidered: blocks.length,
      blocksSelected: selectedBlocks.length,
      departmentsCovered: coveredDepts,
      multiDepartmentBlocks: multiDeptBlocks,
      unscheduledTasks: unscheduled,
      solverRuntimeMs: runtimeMs,
    },
    safetyShield: {
      passed: true, // populated later by safety shield service
      checksPassed: 0,
      checksFailed: 0,
      failedChecks: [],
    },
    explanation: {
      summary: `Optimization ${status}: ${scheduledTaskIds.size}/${tasks.length} tasks scheduled across ${selectedBlocks.length} blocks.`,
      keyReasons,
    },
    ...(solverMeta ? { solver: solverMeta } : {}),
    requiresHumanApproval: true,
    createdAt: new Date().toISOString(),
  };
}
