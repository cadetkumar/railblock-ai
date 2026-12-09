// src/optimization/cpSatEngine.ts

/**
 * RailBlock AI — Phase 3
 * CpSatOptimizationEngine — genuine OR-Tools CP-SAT backed optimizer.
 *
 * This class invokes the Python solver via child_process.spawn():
 *
 *   TypeScript → buildSolverInput() → JSON stdin
 *             → Python OR-Tools CP-SAT (solver/optimize.py)
 *             → JSON stdout → validateSolverOutput()
 *             → extractSolution()
 *
 * If the solver is unavailable and OPTIMIZER_ALLOW_NATIVE_FALLBACK=true,
 * a clearly-labelled native heuristic fallback is used.
 * If OPTIMIZER_ALLOW_NATIVE_FALLBACK=false (default), an error is thrown.
 *
 * SAFETY:
 *   - No automatic approval or execution of any block.
 *   - All results require human review.
 *   - requiresHumanApproval is always true.
 */

import type { OptimizationEngine } from './engine';
import type { OptimizationInput, OptimizationResult } from './types';
import type { SolverMetadata } from './solver/solver.types';
import { buildSolverInput } from './solver/inputBuilder';
import { invokeSolver } from './solver/solverClient';
import { SolverProtocolError } from './solver/solver.validator';
import { extractSolution } from './solution';
import { NativeOptimizationEngine } from './nativeEngine';
import type { ModelVariables } from './model';

const ALLOW_NATIVE_FALLBACK =
  process.env.OPTIMIZER_ALLOW_NATIVE_FALLBACK === 'true';

export class CpSatOptimizationEngine implements OptimizationEngine {
  async solve(input: OptimizationInput): Promise<OptimizationResult> {
    const solverInput = buildSolverInput(input);

    let solverOutput: Awaited<ReturnType<typeof invokeSolver>> | undefined;
    let solverMeta: SolverMetadata;

    try {
      solverOutput = await invokeSolver(solverInput);
    } catch (err) {
      // ── Handle solver unavailability / errors ───────────────────────────
      const isProtocolError = err instanceof SolverProtocolError;
      const code = isProtocolError ? err.code : 'OPTIMIZATION_SOLVER_FAILED';

      console.error(`[CpSatEngine] Solver error (${code}):`, isProtocolError ? err.message : err);

      if (ALLOW_NATIVE_FALLBACK) {
        console.warn('[CpSatEngine] Falling back to NativeOptimizationEngine (NATIVE_FALLBACK mode).');
        const fallback = new NativeOptimizationEngine();
        const fallbackResult = await fallback.solve(input);
        return {
          ...fallbackResult,
          solver: {
            backend: 'NATIVE_FALLBACK',
            status: 'ERROR',
            runtimeMs: 0,
          },
        } as OptimizationResult;
      }

      // Re-throw as a typed error so the service layer can handle it
      if (isProtocolError) throw err;
      throw new SolverProtocolError('OPTIMIZATION_SOLVER_FAILED', String(err));
    }

    // ── Map solver output → TypeScript solution ─────────────────────────────
    const { status, runtimeMs, selectedAssignments, solverStats, objectiveValue, bestBound } = solverOutput;

    // Map SolverStatusString → SolverStatus (same values, just TypeScript constraint)
    const mappedStatus: 'OPTIMAL' | 'FEASIBLE' | 'INFEASIBLE' | 'UNKNOWN' =
      status === 'MODEL_INVALID' ? 'UNKNOWN' : status;

    // Build variable maps from solver assignments so extractSolution can reuse logic
    const taskMap = Object.fromEntries(input.tasks.map((t) => [t.taskId, t]));
    const blockMap = Object.fromEntries(input.blocks.map((b) => [b.blockId, b]));

    // Build x[taskId][blockId] and z[blockId] from solver assignments
    let idx = 0;
    const xVars: Record<string, Record<string, number>> = {};
    const zVars: Record<string, number> = {};
    const valueMap: Record<number, number> = {};

    // Initialise all task×block combinations to 0
    for (const task of input.tasks) {
      xVars[task.taskId] = {};
      for (const block of input.blocks) {
        xVars[task.taskId][block.blockId] = idx;
        valueMap[idx] = 0;
        idx++;
      }
    }
    for (const block of input.blocks) {
      zVars[block.blockId] = idx;
      valueMap[idx] = 0;
      idx++;
    }

    // Set values for solver-selected assignments
    for (const assignment of selectedAssignments) {
      const xIdx = xVars[assignment.taskId]?.[assignment.blockId];
      if (xIdx !== undefined) valueMap[xIdx] = 1;
    }
    for (const bid of solverOutput.selectedBlockIds) {
      const zIdx = zVars[bid];
      if (zIdx !== undefined) valueMap[zIdx] = 1;
    }

    const fakeSolver = { value: (i: number) => valueMap[i] ?? 0 };
    const vars: ModelVariables = { x: xVars, z: zVars };

    // Build solver metadata
    solverMeta = {
      backend: 'OR_TOOLS_CP_SAT',
      status: status as SolverMetadata['status'],
      runtimeMs,
      objectiveValue,
      bestBound,
      variables: solverStats?.variables,
      constraints: solverStats?.constraints,
    };

    const result = extractSolution({
      input,
      vars,
      solver: fakeSolver,
      status: mappedStatus,
      runtimeMs,
      solverMeta,
    });

    return result;
  }
}
