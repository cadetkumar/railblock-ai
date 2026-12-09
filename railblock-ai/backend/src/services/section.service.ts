/**
 * RailBlock AI — Phase 1
 * Section service — all database logic for sections.
 */

import { Section } from '../models/Section';
import { parsePagination, buildPaginationMeta } from '../utils/pagination';
import { createNotFoundError, createDuplicateError } from '../utils/errors';
import type { CreateSectionInput, UpdateSectionInput } from '../validators/section.validator';

interface SectionFilters {
  zone?: string;
  division?: string;
  active?: string;
}

export async function listSections(query: Record<string, unknown>) {
  const { page, pageSize, skip } = parsePagination(query);

  const filter: Record<string, unknown> = {};
  const q = query as SectionFilters;
  if (q.zone) filter['zone'] = q.zone;
  if (q.division) filter['division'] = q.division;
  if (q.active !== undefined) filter['active'] = q.active === 'true';

  const [data, total] = await Promise.all([
    Section.find(filter).sort({ sectionId: 1 }).skip(skip).limit(pageSize).lean(),
    Section.countDocuments(filter),
  ]);

  return { data, pagination: buildPaginationMeta(page, pageSize, total) };
}

export async function getSectionById(sectionId: string) {
  const section = await Section.findOne({ sectionId }).lean();
  if (!section) throw createNotFoundError('Section', sectionId);
  return section;
}

export async function createSection(input: CreateSectionInput) {
  const exists = await Section.exists({ sectionId: input.sectionId });
  if (exists) throw createDuplicateError('Section', input.sectionId);
  const section = await Section.create(input);
  return section.toObject();
}

export async function updateSection(sectionId: string, input: UpdateSectionInput) {
  const section = await Section.findOneAndUpdate(
    { sectionId },
    { $set: input },
    { new: true, runValidators: true },
  ).lean();
  if (!section) throw createNotFoundError('Section', sectionId);
  return section;
}
