import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from '../utils/errors.js';

/**
 * Zod validator for the Risk Engine query parameters.
 * Supports optional `page` and `limit` (both must be positive integers).
 */
export const riskQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val === undefined ? undefined : parseInt(val, 10)))
    .refine((num) => num === undefined || (Number.isInteger(num) && num > 0), {
      message: 'page must be a positive integer',
    })
    .default(1),
  limit: z
    .string()
    .optional()
    .transform((val) => (val === undefined ? undefined : parseInt(val, 10)))
    .refine((num) => num === undefined || (Number.isInteger(num) && num > 0), {
      message: 'limit must be a positive integer',
    })
    .default(50),
});

/** Middleware that validates `req.query` against `riskQuerySchema`. */
export function validateRiskQuery(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  try {
    const parsed = riskQuerySchema.parse(req.query);
    // Overwrite with parsed values (ensures numbers).
    req.query = parsed as any;
    next();
  } catch (err) {
    // Zod returns a ZodError; wrap it in our AppError for consistency.
    next(new AppError('Invalid query parameters for risk endpoints', 400, err));
  }
}
