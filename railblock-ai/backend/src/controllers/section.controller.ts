import type { Request, Response, NextFunction } from 'express';
import * as sectionService from '../services/section.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';
import type { CreateSectionInput, UpdateSectionInput } from '../validators/section.validator';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { data, pagination } = await sectionService.listSections(req.query as Record<string, unknown>);
    sendPaginated(res, data, pagination);
  } catch (err) { next(err); }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const section = await sectionService.getSectionById(req.params['sectionId'] as string);
    sendSuccess(res, section);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const section = await sectionService.createSection(req.body as CreateSectionInput);
    sendSuccess(res, section, 201);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const section = await sectionService.updateSection(
      req.params['sectionId'] as string,
      req.body as UpdateSectionInput,
    );
    sendSuccess(res, section);
  } catch (err) { next(err); }
}
