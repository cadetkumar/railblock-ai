import type { Request, Response, NextFunction } from 'express';
import * as taskService from '../services/task.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';
import type { CreateTaskInput, UpdateTaskInput } from '../validators/task.validator';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { data, pagination } = await taskService.listTasks(req.query as Record<string, unknown>);
    sendPaginated(res, data, pagination);
  } catch (err) { next(err); }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task = await taskService.getTaskById(req.params['taskId'] as string);
    sendSuccess(res, task);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task = await taskService.createTask(req.body as CreateTaskInput);
    sendSuccess(res, task, 201);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task = await taskService.updateTask(
      req.params['taskId'] as string,
      req.body as UpdateTaskInput,
    );
    sendSuccess(res, task);
  } catch (err) { next(err); }
}
