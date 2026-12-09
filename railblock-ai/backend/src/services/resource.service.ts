import { Resource } from '../models/Resource';
import { Section } from '../models/Section';
import { parsePagination, buildPaginationMeta } from '../utils/pagination';
import { createNotFoundError, createDuplicateError, createRelationshipError } from '../utils/errors';
import type { CreateResourceInput, UpdateResourceInput } from '../validators/resource.validator';

interface ResourceFilters {
  sectionId?: string;
  department?: string;
  resourceType?: string;
  status?: string;
}

export async function listResources(query: Record<string, unknown>) {
  const { page, pageSize, skip } = parsePagination(query);
  const filter: Record<string, unknown> = {};
  const q = query as ResourceFilters;
  if (q.sectionId) filter['sectionId'] = q.sectionId;
  if (q.department) filter['department'] = q.department;
  if (q.resourceType) filter['resourceType'] = q.resourceType;
  if (q.status) filter['status'] = q.status;

  const [data, total] = await Promise.all([
    Resource.find(filter).sort({ department: 1, resourceId: 1 }).skip(skip).limit(pageSize).lean(),
    Resource.countDocuments(filter),
  ]);
  return { data, pagination: buildPaginationMeta(page, pageSize, total) };
}

export async function getResourceById(resourceId: string) {
  const resource = await Resource.findOne({ resourceId }).lean();
  if (!resource) throw createNotFoundError('Resource', resourceId);
  return resource;
}

export async function createResource(input: CreateResourceInput) {
  const [exists, sectionExists] = await Promise.all([
    Resource.exists({ resourceId: input.resourceId }),
    Section.exists({ sectionId: input.sectionId }),
  ]);
  if (exists) throw createDuplicateError('Resource', input.resourceId);
  if (!sectionExists) throw createRelationshipError(`Section '${input.sectionId}' does not exist.`);
  const resource = await Resource.create(input);
  return resource.toObject();
}

export async function updateResource(resourceId: string, input: UpdateResourceInput) {
  if (input.sectionId) {
    const sectionExists = await Section.exists({ sectionId: input.sectionId });
    if (!sectionExists) throw createRelationshipError(`Section '${input.sectionId}' does not exist.`);
  }
  const resource = await Resource.findOneAndUpdate(
    { resourceId },
    { $set: input },
    { new: true, runValidators: true },
  ).lean();
  if (!resource) throw createNotFoundError('Resource', resourceId);
  return resource;
}
