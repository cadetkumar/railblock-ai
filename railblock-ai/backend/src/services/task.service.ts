/**
 * RailBlock AI — Phase 1
 * MaintenanceTask service — all database logic for maintenance tasks.
 */

import { MaintenanceTask } from '../models/MaintenanceTask';
import { Asset } from '../models/Asset';
import { Section } from '../models/Section';
import { parsePagination, buildPaginationMeta } from '../utils/pagination';
import {
  createNotFoundError,
  createDuplicateError,
  createRelationshipError,
} from '../utils/errors';
import type { CreateTaskInput, UpdateTaskInput } from '../validators/task.validator';

interface TaskFilters {
  department?: string;
  sectionId?: string;
  status?: string;
  safetyCritical?: string;
  severityMin?: string;
  dueBefore?: string;
  workZoneId?: string;
  trackId?: string;
}

export async function listTasks(query: Record<string, unknown>) {
  const { page, pageSize, skip } = parsePagination(query);

  const filter: Record<string, unknown> = {};
  const q = query as TaskFilters;
  if (q.department) filter['department'] = q.department;
  if (q.sectionId) filter['sectionId'] = q.sectionId;
  if (q.status) filter['status'] = q.status;
  if (q.safetyCritical !== undefined) filter['safetyCritical'] = q.safetyCritical === 'true';
  if (q.severityMin) filter['severity'] = { $gte: parseInt(q.severityMin, 10) };
  if (q.dueBefore) filter['dueDate'] = { $lte: new Date(q.dueBefore) };
  if (q.workZoneId) filter['workZoneId'] = q.workZoneId;
  if (q.trackId) filter['trackId'] = q.trackId;

  const [data, total] = await Promise.all([
    MaintenanceTask.find(filter)
      .sort({ dueDate: 1, severity: -1 })
      .skip(skip)
      .limit(pageSize)
      .lean(),
    MaintenanceTask.countDocuments(filter),
  ]);

  return { data, pagination: buildPaginationMeta(page, pageSize, total) };
}

export async function getTaskById(taskId: string) {
  const task = await MaintenanceTask.findOne({ taskId }).lean();
  if (!task) throw createNotFoundError('MaintenanceTask', taskId);
  return task;
}

async function validateTaskRelationships(
  assetId: string,
  sectionId: string,
): Promise<void> {
  const [asset, section] = await Promise.all([
    Asset.findOne({ assetId }).lean(),
    Section.exists({ sectionId }),
  ]);

  if (!asset) throw createRelationshipError(`Asset '${assetId}' does not exist.`);
  if (!section) throw createRelationshipError(`Section '${sectionId}' does not exist.`);
  if (asset.sectionId !== sectionId) {
    throw createRelationshipError(
      `Asset '${assetId}' belongs to section '${asset.sectionId}', not '${sectionId}'.`,
    );
  }
}

export async function createTask(input: CreateTaskInput) {
  const exists = await MaintenanceTask.exists({ taskId: input.taskId });
  if (exists) throw createDuplicateError('MaintenanceTask', input.taskId);
  await validateTaskRelationships(input.assetId, input.sectionId);
  const task = await MaintenanceTask.create(input);
  return task.toObject();
}

export async function updateTask(taskId: string, input: UpdateTaskInput) {
  if (input.assetId || input.sectionId) {
    const existing = await MaintenanceTask.findOne({ taskId }).lean();
    if (!existing) throw createNotFoundError('MaintenanceTask', taskId);
    const newAssetId = input.assetId ?? existing.assetId;
    const newSectionId = input.sectionId ?? existing.sectionId;
    await validateTaskRelationships(newAssetId, newSectionId);
  }
  const task = await MaintenanceTask.findOneAndUpdate(
    { taskId },
    { $set: input },
    { new: true, runValidators: true },
  ).lean();
  if (!task) throw createNotFoundError('MaintenanceTask', taskId);
  return task;
}
