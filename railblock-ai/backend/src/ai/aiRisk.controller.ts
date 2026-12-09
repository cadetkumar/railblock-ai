import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { sendSuccess } from '../utils/apiResponse.js';
import { AiRiskService } from './aiRisk.service.js';
import { AiProtocolError } from './aiRisk.validator.js';
import fs from 'fs/promises';
import path from 'path';

const predictSingleSchema = z.object({
  taskId: z.string(),
});

const predictBatchSchema = z.object({
  taskIds: z.array(z.string()).min(1).max(500),
});

export async function predictSingle(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = predictSingleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: { code: 'AI_INVALID_INPUT', message: 'Validation error' }, details: parsed.error.errors });
      return;
    }
    const result = await AiRiskService.predictTask(parsed.data.taskId);
    sendSuccess(res, result);
  } catch (err) {
    if (err instanceof AiProtocolError) {
      res.status(err.code === 'AI_TASK_NOT_FOUND' ? 404 : 503).json({ success: false, error: { code: err.code, message: err.message } });
      return;
    }
    next(err);
  }
}

export async function predictBatch(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = predictBatchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ success: false, error: { code: 'AI_INVALID_INPUT', message: 'Validation error' }, details: parsed.error.errors });
      return;
    }
    const result = await AiRiskService.predictBatch(parsed.data.taskIds);
    sendSuccess(res, { predictions: result });
  } catch (err) {
    if (err instanceof AiProtocolError) {
      res.status(err.code === 'AI_TASK_NOT_FOUND' ? 404 : 503).json({ success: false, error: { code: err.code, message: err.message } });
      return;
    }
    next(err);
  }
}

export async function checkHealth(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Check if model file exists
    const modelPath = path.resolve(process.cwd(), 'ai/model.joblib');
    const metaPath = path.resolve(process.cwd(), 'ai/model_metadata.json');
    
    let modelExists = false;
    let meta = null;
    try {
      await fs.access(modelPath);
      modelExists = true;
      const metaData = await fs.readFile(metaPath, 'utf8');
      meta = JSON.parse(metaData);
    } catch {
      // ignore
    }

    if (!modelExists) {
      sendSuccess(res, { available: false, error: 'Model not found' }, 503);
      return;
    }

    sendSuccess(res, {
      available: true,
      python: true,
      model: true,
      modelName: meta?.modelName || 'unknown',
      modelVersion: meta?.version || 'unknown',
    });
  } catch (err) {
    next(err);
  }
}
