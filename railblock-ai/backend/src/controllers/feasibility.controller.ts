import type { Request, Response, NextFunction } from 'express';
import { sendSuccess } from '../utils/apiResponse.js';
import { FeasibilityService } from '../services/feasibility.service.js';
import type { FeasibilityResult } from '../types/priority.js';

/**
 * GET /api/v1/feasibility/:taskId/:blockId
 * Evaluates feasibility of assigning the given task to the given block window.
 * Returns a FeasibilityResult JSON payload.
 */
export async function getFeasibility(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { taskId, blockId } = req.params;
    const result: FeasibilityResult = await FeasibilityService.evaluate(taskId, blockId);
    sendSuccess(res, result);
  } catch (err) {
    // Let the central error middleware format the response.
    next(err);
  }
}
