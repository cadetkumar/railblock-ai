// src/controllers/optimization.controller.ts

/**
 * RailBlock AI — Phase 3
 * Optimization Controller.
 *
 * Handles all /api/v1/optimization/* routes.
 *
 * SAFETY NOTICE: No plan produced by this system is automatically approved
 * or executed. All output requires human review by a qualified railway
 * engineer before any action is taken.
 */

import type { Request, Response, NextFunction } from 'express';
import { sendSuccess } from '../utils/apiResponse.js';
import { OptimizationService } from '../services/optimization.service.js';
import {
  optimizationRunRequestSchema,
  scenarioRequestSchema,
  optimizationIdParamSchema,
} from '../validators/optimization.validator.js';
import { SolverProtocolError } from '../optimization/solver/solver.validator.js';

/**
 * POST /api/v1/optimization/run
 * Run the constraint optimization engine and return the best block plan.
 */
export async function runOptimization(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = optimizationRunRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: 'Validation error', details: parsed.error.errors });
      return;
    }
    const result = await OptimizationService.runOptimization(parsed.data);
    sendSuccess(res, result, 201);
  } catch (err) {
    if (err instanceof SolverProtocolError) {
      const statusCode = err.code === 'OPTIMIZATION_SOLVER_UNAVAILABLE' ? 503
        : err.code === 'OPTIMIZATION_SOLVER_TIMEOUT' ? 504
        : 500;
      res.status(statusCode).json({ success: false, error: err.code, message: err.message });
      return;
    }
    next(err);
  }
}

/**
 * GET /api/v1/optimization/:id
 * Fetch a stored optimization run by its optimizationId.
 */
export async function getOptimizationById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = optimizationIdParamSchema.safeParse(req.params);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: 'Validation error', details: parsed.error.errors });
      return;
    }
    const result = await OptimizationService.getById(parsed.data.id);
    if (!result) {
      res.status(404).json({ success: false, error: `Optimization run ${parsed.data.id} not found` });
      return;
    }
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/v1/optimization/scenario
 * What-if: run optimization with scenario overrides (excluded blocks/tasks or custom weights).
 */
export async function runScenario(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = scenarioRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: 'Validation error', details: parsed.error.errors });
      return;
    }
    const result = await OptimizationService.runOptimization(parsed.data);
    sendSuccess(res, result, 201);
  } catch (err) {
    if (err instanceof SolverProtocolError) {
      const statusCode = err.code === 'OPTIMIZATION_SOLVER_UNAVAILABLE' ? 503
        : err.code === 'OPTIMIZATION_SOLVER_TIMEOUT' ? 504
        : 500;
      res.status(statusCode).json({ success: false, error: err.code, message: err.message });
      return;
    }
    next(err);
  }
}

/**
 * GET /api/v1/optimization/:id/baseline
 * Return the greedy baseline plan for comparison to the stored optimization.
 */
export async function getBaseline(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = optimizationIdParamSchema.safeParse(req.params);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: 'Validation error', details: parsed.error.errors });
      return;
    }
    // Fetch original run to copy its planning horizon/weights, then run baseline
    const original = await OptimizationService.getById(parsed.data.id);
    if (!original) {
      res.status(404).json({ success: false, error: `Optimization run ${parsed.data.id} not found` });
      return;
    }
    const baseline = await OptimizationService.runBaseline({
      startTime: original.planningHorizon.startTime,
      endTime: original.planningHorizon.endTime,
      weights: original.objective.weights,
    });
    sendSuccess(res, {
      optimized: original,
      baseline,
      delta: {
        tasksScheduledDelta: original.metrics.tasksScheduled - baseline.metrics.tasksScheduled,
        criticalCoverageDelta:
          original.metrics.criticalTaskCoveragePercent -
          baseline.metrics.criticalTaskCoveragePercent,
        objectiveScoreDelta: original.objective.score - baseline.objective.score,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/v1/optimization/:id/explanation
 * Return the explanation section of a stored optimization run.
 */
export async function getExplanation(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = optimizationIdParamSchema.safeParse(req.params);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: 'Validation error', details: parsed.error.errors });
      return;
    }
    const run = await OptimizationService.getById(parsed.data.id);
    if (!run) {
      res.status(404).json({ success: false, error: `Optimization run ${parsed.data.id} not found` });
      return;
    }
    sendSuccess(res, {
      optimizationId: run.optimizationId,
      status: run.status,
      explanation: run.explanation,
      safetyShield: run.safetyShield,
      requiresHumanApproval: run.requiresHumanApproval,
    });
  } catch (err) {
    next(err);
  }
}
