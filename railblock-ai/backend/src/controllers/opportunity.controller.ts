import type { Request, Response, NextFunction } from 'express';
import { sendSuccess } from '../utils/apiResponse.js';
import { OpportunityService } from '../services/opportunity.service.js';
import type { OpportunityResult } from '../types/priority.js';

/**
 * GET /api/v1/opportunity/:blockId
 * Returns an opportunity analysis for the given block window.
 */
export async function getBlockOpportunity(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { blockId } = req.params;
    const result: OpportunityResult = await OpportunityService.evaluateBlock(blockId);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}
