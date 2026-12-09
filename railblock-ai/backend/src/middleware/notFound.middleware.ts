/**
 * RailBlock AI — Phase 1
 * 404 handler for unmatched routes.
 */

import type { Request, Response } from 'express';
import { sendError } from '../utils/apiResponse.js';

export function notFoundMiddleware(req: Request, res: Response): void {
  sendError(res, 404, 'ROUTE_NOT_FOUND', `Route not found: ${req.method} ${req.originalUrl}`);
}
