/**
 * RailBlock AI — Phase 1
 * Express application factory.
 */

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { config } from './config/env';
import { loggerMiddleware } from './middleware/logger.middleware';
import { errorMiddleware } from './middleware/error.middleware';
import { notFoundMiddleware } from './middleware/notFound.middleware';
import healthRouter from './routes/health.routes';
import apiRouter from './routes/index';

export function createApp() {
  const app = express();

  // ── Security ──────────────────────────────────────────────────────────────
  app.use(helmet());
  app.use(
    cors({
      origin: config.CORS_ORIGIN,
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
    }),
  );

  // ── Logging ───────────────────────────────────────────────────────────────
  app.use(loggerMiddleware);

  // ── Body parsing ──────────────────────────────────────────────────────────
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // ── Routes ────────────────────────────────────────────────────────────────
  app.use('/health', healthRouter);
  app.use('/api/v1', apiRouter);

  // ── 404 ───────────────────────────────────────────────────────────────────
  app.use(notFoundMiddleware);

  // ── Error handler ─────────────────────────────────────────────────────────
  app.use(errorMiddleware);

  return app;
}
