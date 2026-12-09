/**
 * RailBlock AI — Phase 1
 * Zod validation middleware factory.
 */

import type { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { sendError } from '../utils/apiResponse.js';

type Target = 'body' | 'query' | 'params';

export function validate(schema: ZodSchema, target: Target = 'body') {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      const flat = (result.error as ZodError).flatten();
      sendError(res, 422, 'VALIDATION_ERROR', 'Request validation failed.', flat);
      return;
    }
    // Replace the target with the parsed (and coerced) value
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (req as any)[target] = result.data;
    next();
  };
}
