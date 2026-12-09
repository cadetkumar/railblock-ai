import type { Request, Response } from 'express';
import { getDBStatus } from '../config/database';
import { config } from '../config/env';
import { sendSuccess, sendError } from '../utils/apiResponse';

export async function healthCheck(_req: Request, res: Response): Promise<void> {
  const dbStatus = getDBStatus();
  if (dbStatus !== 'connected') {
    sendError(res, 503, 'DB_UNAVAILABLE', 'Database is not connected.', { database: dbStatus });
    return;
  }
  sendSuccess(res, {
    status: 'ok',
    database: dbStatus,
    version: config.APP_VERSION,
    timestamp: new Date().toISOString(),
  });
}
