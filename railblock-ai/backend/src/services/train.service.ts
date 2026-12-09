import { Train } from '../models/Train';
import { Section } from '../models/Section';
import { parsePagination, buildPaginationMeta } from '../utils/pagination';
import { createNotFoundError, createDuplicateError, createRelationshipError } from '../utils/errors';
import type { CreateTrainInput, UpdateTrainInput } from '../validators/train.validator';

interface TrainFilters {
  sectionId?: string;
  trainType?: string;
  priority?: string;
  trackId?: string;
}

export async function listTrains(query: Record<string, unknown>) {
  const { page, pageSize, skip } = parsePagination(query);
  const filter: Record<string, unknown> = {};
  const q = query as TrainFilters;
  if (q.sectionId) filter['sectionId'] = q.sectionId;
  if (q.trainType) filter['trainType'] = q.trainType;
  if (q.priority) filter['priority'] = q.priority;
  if (q.trackId) filter['trackId'] = q.trackId;

  const [data, total] = await Promise.all([
    Train.find(filter).sort({ entryTime: 1 }).skip(skip).limit(pageSize).lean(),
    Train.countDocuments(filter),
  ]);
  return { data, pagination: buildPaginationMeta(page, pageSize, total) };
}

export async function getTrainById(trainId: string) {
  const train = await Train.findOne({ trainId }).lean();
  if (!train) throw createNotFoundError('Train', trainId);
  return train;
}

export async function createTrain(input: CreateTrainInput) {
  const [exists, sectionExists] = await Promise.all([
    Train.exists({ trainId: input.trainId }),
    Section.exists({ sectionId: input.sectionId }),
  ]);
  if (exists) throw createDuplicateError('Train', input.trainId);
  if (!sectionExists) throw createRelationshipError(`Section '${input.sectionId}' does not exist.`);
  const train = await Train.create(input);
  return train.toObject();
}

export async function updateTrain(trainId: string, input: UpdateTrainInput) {
  if (input.sectionId) {
    const sectionExists = await Section.exists({ sectionId: input.sectionId });
    if (!sectionExists) throw createRelationshipError(`Section '${input.sectionId}' does not exist.`);
  }
  const train = await Train.findOneAndUpdate(
    { trainId },
    { $set: input },
    { new: true, runValidators: true },
  ).lean();
  if (!train) throw createNotFoundError('Train', trainId);
  return train;
}
