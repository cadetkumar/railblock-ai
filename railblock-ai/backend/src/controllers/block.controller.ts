import type { Request, Response, NextFunction } from 'express';
import * as blockService from '../services/block.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';
import type { CreateBlockInput, UpdateBlockInput } from '../validators/block.validator';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { data, pagination } = await blockService.listBlocks(req.query as Record<string, unknown>);
    sendPaginated(res, data, pagination);
  } catch (err) { next(err); }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const block = await blockService.getBlockById(req.params['blockId'] as string);
    sendSuccess(res, block);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const block = await blockService.createBlock(req.body as CreateBlockInput);
    sendSuccess(res, block, 201);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const block = await blockService.updateBlock(
      req.params['blockId'] as string,
      req.body as UpdateBlockInput,
    );
    sendSuccess(res, block);
  } catch (err) { next(err); }
}
