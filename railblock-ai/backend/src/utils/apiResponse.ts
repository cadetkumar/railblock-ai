/**
 * RailBlock AI — Phase 1
 * Standardized API response helpers.
 */

import type { Response } from 'express';
import type { PaginationMeta } from '../types/api.js';

export function sendSuccess<T>(res: Response, data: T, statusCode = 200): void {
  res.status(statusCode).json({ success: true, data });
}

export function sendPaginated<T>(
  res: Response,
  data: T[],
  pagination: PaginationMeta,
): void {
  res.status(200).json({ success: true, data, pagination });
}

export function sendError(
  res: Response,
  statusCode: number,
  code: string,
  message: string,
  details?: unknown,
): void {
  const body: Record<string, unknown> = { success: false, error: { code, message } };
  if (details !== undefined) {
    (body['error'] as Record<string, unknown>)['details'] = details;
  }
  res.status(statusCode).json(body);
}
