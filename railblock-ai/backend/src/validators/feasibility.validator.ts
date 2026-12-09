import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from '../utils/errors.js';

/**
 * Zod validator for feasibility endpoint path parameters.
 * Both `taskId` and `blockId` must be non‑empty strings.
 */
const feasibilityParamsSchema = z.object({
  taskId: z.string().min(1, { message: 'taskId is required' }),
  blockId: z.string().min(1, { message: 'blockId is required' }),
});

/** Middleware that validates `req.params` against `feasibilityParamsSchema`. */
export function validateFeasibilityParams(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  try {
    const parsed = feasibilityParamsSchema.parse(req.params);
    // Overwrite params with parsed (ensures correct type).
    req.params = parsed as any;
    next();
  } catch (err) {
    // Wrap ZodError in our AppError for consistent error handling.
    next(new AppError('Invalid feasibility path parameters', 400, err));
  }
}
