import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from '../utils/errors.js';

/** Validate path parameter blockId */
const opportunityParamsSchema = z.object({
  blockId: z.string().min(1, { message: 'blockId is required' }),
});

export function validateOpportunityParams(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  try {
    const parsed = opportunityParamsSchema.parse(req.params);
    req.params = parsed as any;
    next();
  } catch (err) {
    next(new AppError('Invalid opportunity path parameters', 400, err));
  }
}
