import type { Request, Response, NextFunction } from 'express';
import * as trainService from '../services/train.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';
import type { CreateTrainInput, UpdateTrainInput } from '../validators/train.validator';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { data, pagination } = await trainService.listTrains(req.query as Record<string, unknown>);
    sendPaginated(res, data, pagination);
  } catch (err) { next(err); }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const train = await trainService.getTrainById(req.params['trainId'] as string);
    sendSuccess(res, train);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const train = await trainService.createTrain(req.body as CreateTrainInput);
    sendSuccess(res, train, 201);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const train = await trainService.updateTrain(
      req.params['trainId'] as string,
      req.body as UpdateTrainInput,
    );
    sendSuccess(res, train);
  } catch (err) { next(err); }
}
