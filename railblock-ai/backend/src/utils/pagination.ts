/**
 * RailBlock AI — Phase 1
 * Pagination parsing and meta-building utilities.
 */

import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from '../constants/railway.constants.js';
import type { ParsedPagination, PaginationMeta } from '../types/api.js';

export function parsePagination(query: Record<string, unknown>): ParsedPagination {
  const rawPage = parseInt(String(query['page'] ?? '1'), 10);
  const rawSize = parseInt(String(query['pageSize'] ?? String(DEFAULT_PAGE_SIZE)), 10);

  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
  const pageSize =
    Number.isFinite(rawSize) && rawSize > 0
      ? Math.min(rawSize, MAX_PAGE_SIZE)
      : DEFAULT_PAGE_SIZE;

  return { page, pageSize, skip: (page - 1) * pageSize };
}

export function buildPaginationMeta(
  page: number,
  pageSize: number,
  total: number,
): PaginationMeta {
  return {
    page,
    pageSize,
    total,
    totalPages: Math.ceil(total / pageSize),
  };
}
