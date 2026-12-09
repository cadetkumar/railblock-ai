import { BlockWindow } from '../models/BlockWindow';
import { Section } from '../models/Section';
import { parsePagination, buildPaginationMeta } from '../utils/pagination';
import { createNotFoundError, createDuplicateError, createRelationshipError } from '../utils/errors';
import type { CreateBlockInput, UpdateBlockInput } from '../validators/block.validator';

interface BlockFilters {
  sectionId?: string;
  blockType?: string;
  available?: string;
  status?: string;
  trackId?: string;
}

export async function listBlocks(query: Record<string, unknown>) {
  const { page, pageSize, skip } = parsePagination(query);
  const filter: Record<string, unknown> = {};
  const q = query as BlockFilters;
  if (q.sectionId) filter['sectionId'] = q.sectionId;
  if (q.blockType) filter['blockType'] = q.blockType;
  if (q.available !== undefined) filter['available'] = q.available === 'true';
  if (q.status) filter['status'] = q.status;
  if (q.trackId) filter['trackId'] = q.trackId;

  const [data, total] = await Promise.all([
    BlockWindow.find(filter).sort({ startTime: 1 }).skip(skip).limit(pageSize).lean(),
    BlockWindow.countDocuments(filter),
  ]);
  return { data, pagination: buildPaginationMeta(page, pageSize, total) };
}

export async function getBlockById(blockId: string) {
  const block = await BlockWindow.findOne({ blockId }).lean();
  if (!block) throw createNotFoundError('BlockWindow', blockId);
  return block;
}

export async function createBlock(input: CreateBlockInput) {
  const [exists, sectionExists] = await Promise.all([
    BlockWindow.exists({ blockId: input.blockId }),
    Section.exists({ sectionId: input.sectionId }),
  ]);
  if (exists) throw createDuplicateError('BlockWindow', input.blockId);
  if (!sectionExists) throw createRelationshipError(`Section '${input.sectionId}' does not exist.`);
  const block = await BlockWindow.create(input);
  return block.toObject();
}

export async function updateBlock(blockId: string, input: UpdateBlockInput) {
  if (input.sectionId) {
    const sectionExists = await Section.exists({ sectionId: input.sectionId });
    if (!sectionExists) throw createRelationshipError(`Section '${input.sectionId}' does not exist.`);
  }
  const block = await BlockWindow.findOneAndUpdate(
    { blockId },
    { $set: input },
    { new: true, runValidators: true },
  ).lean();
  if (!block) throw createNotFoundError('BlockWindow', blockId);
  return block;
}
