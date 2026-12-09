import type { Request, Response, NextFunction } from 'express';
import * as resourceService from '../services/resource.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';
import type { CreateResourceInput, UpdateResourceInput } from '../validators/resource.validator';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { data, pagination } = await resourceService.listResources(req.query as Record<string, unknown>);
    sendPaginated(res, data, pagination);
  } catch (err) { next(err); }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const resource = await resourceService.getResourceById(req.params['resourceId'] as string);
    sendSuccess(res, resource);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const resource = await resourceService.createResource(req.body as CreateResourceInput);
    sendSuccess(res, resource, 201);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const resource = await resourceService.updateResource(
      req.params['resourceId'] as string,
      req.body as UpdateResourceInput,
    );
    sendSuccess(res, resource);
  } catch (err) { next(err); }
}
