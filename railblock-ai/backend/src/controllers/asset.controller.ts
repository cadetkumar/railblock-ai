import type { Request, Response, NextFunction } from 'express';
import * as assetService from '../services/asset.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';
import type { CreateAssetInput, UpdateAssetInput } from '../validators/asset.validator';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { data, pagination } = await assetService.listAssets(req.query as Record<string, unknown>);
    sendPaginated(res, data, pagination);
  } catch (err) { next(err); }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const asset = await assetService.getAssetById(req.params['assetId'] as string);
    sendSuccess(res, asset);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const asset = await assetService.createAsset(req.body as CreateAssetInput);
    sendSuccess(res, asset, 201);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const asset = await assetService.updateAsset(
      req.params['assetId'] as string,
      req.body as UpdateAssetInput,
    );
    sendSuccess(res, asset);
  } catch (err) { next(err); }
}
