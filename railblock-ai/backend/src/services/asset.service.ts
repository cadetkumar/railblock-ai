/**
 * RailBlock AI — Phase 1
 * Asset service — all database logic for assets.
 */

import { Asset } from '../models/Asset';
import { Section } from '../models/Section';
import { parsePagination, buildPaginationMeta } from '../utils/pagination';
import {
  createNotFoundError,
  createDuplicateError,
  createRelationshipError,
} from '../utils/errors';
import type { CreateAssetInput, UpdateAssetInput } from '../validators/asset.validator';

interface AssetFilters {
  department?: string;
  sectionId?: string;
  assetType?: string;
  status?: string;
  criticality?: string;
}

export async function listAssets(query: Record<string, unknown>) {
  const { page, pageSize, skip } = parsePagination(query);

  const filter: Record<string, unknown> = {};
  const q = query as AssetFilters;
  if (q.department) filter['department'] = q.department;
  if (q.sectionId) filter['sectionId'] = q.sectionId;
  if (q.assetType) filter['assetType'] = q.assetType;
  if (q.status) filter['status'] = q.status;
  if (q.criticality) filter['criticality'] = parseInt(q.criticality, 10);

  const [data, total] = await Promise.all([
    Asset.find(filter).sort({ sectionId: 1, assetId: 1 }).skip(skip).limit(pageSize).lean(),
    Asset.countDocuments(filter),
  ]);

  return { data, pagination: buildPaginationMeta(page, pageSize, total) };
}

export async function getAssetById(assetId: string) {
  const asset = await Asset.findOne({ assetId }).lean();
  if (!asset) throw createNotFoundError('Asset', assetId);
  return asset;
}

async function validateSectionExists(sectionId: string): Promise<void> {
  const exists = await Section.exists({ sectionId });
  if (!exists) throw createRelationshipError(`Section '${sectionId}' does not exist.`);
}

export async function createAsset(input: CreateAssetInput) {
  const exists = await Asset.exists({ assetId: input.assetId });
  if (exists) throw createDuplicateError('Asset', input.assetId);
  await validateSectionExists(input.sectionId);
  const asset = await Asset.create(input);
  return asset.toObject();
}

export async function updateAsset(assetId: string, input: UpdateAssetInput) {
  if (input.sectionId) await validateSectionExists(input.sectionId);
  const asset = await Asset.findOneAndUpdate(
    { assetId },
    { $set: input },
    { new: true, runValidators: true },
  ).lean();
  if (!asset) throw createNotFoundError('Asset', assetId);
  return asset;
}
