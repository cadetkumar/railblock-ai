/**
 * RailBlock AI — Phase 1
 * Centralized Express error handling middleware.
 */

import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import mongoose from 'mongoose';
import { AppError } from '../utils/errors.js';
import { sendError } from '../utils/apiResponse.js';

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // ── Operational AppError ──────────────────────────────────────────────────
  if (err instanceof AppError) {
    sendError(res, err.statusCode, err.code, err.message);
    return;
  }

  // ── Zod validation error ──────────────────────────────────────────────────
  if (err instanceof ZodError) {
    sendError(res, 422, 'VALIDATION_ERROR', 'Request validation failed.', err.flatten());
    return;
  }

  // ── Mongoose duplicate key ────────────────────────────────────────────────
  if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
    const field = Object.keys(err.keyValue as object)[0] ?? 'field';
    sendError(res, 409, 'DUPLICATE_KEY', `Duplicate value for ${field}.`);
    return;
  }

  // ── Mongoose validation error ─────────────────────────────────────────────
  if (err instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(err.errors).map((e) => e.message);
    sendError(res, 422, 'MONGOOSE_VALIDATION_ERROR', messages.join('; '));
    return;
  }

  // ── Mongoose cast error (invalid ObjectId etc.) ───────────────────────────
  if (err instanceof mongoose.Error.CastError) {
    sendError(res, 400, 'INVALID_ID', `Invalid value for field: ${err.path}`);
    return;
  }

  // ── Unexpected error ──────────────────────────────────────────────────────
  console.error('[ERROR] Unhandled error:', err);
  sendError(res, 500, 'INTERNAL_SERVER_ERROR', 'An unexpected error occurred.');
}
