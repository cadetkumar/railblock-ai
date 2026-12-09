import type { Request, Response, NextFunction } from 'express';
import { sendSuccess } from '../utils/apiResponse.js';
import { PriorityEngine } from '../services/risk.service.js';
import type { PriorityResult } from '../types/priority.js';

/**
 * GET /api/v1/risk/tasks
 * Returns priority results for all eligible tasks (PENDING, DEFERRED).
 * Supports optional pagination via `page` and `limit` query params.
 */
export async function getTaskPriorities(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 50;
    const skip = (page - 1) * limit;

    // Fetch all eligible tasks, then slice for pagination (simple approach).
    const all = await PriorityEngine.computeAll();
    const paginated = all.slice(skip, skip + limit);

    sendSuccess(res, {
      page,
      limit,
      total: all.length,
      results: paginated as PriorityResult[],
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/v1/risk/tasks/:taskId
 * Returns the priority result for a single task.
 */
export async function getTaskPriority(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { taskId } = req.params;
    const result = await PriorityEngine.computeMany([taskId]);
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: `Task ${taskId} not found` });
    }
    sendSuccess(res, result[0] as PriorityResult);
  } catch (err) {
    next(err);
  }
}
