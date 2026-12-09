/**
 * RailBlock AI — Phase 1
 * Railway domain constants.
 * All enum values used across models, validators, and services.
 * NOTE: Synthetic prototype data — not live Indian Railways data.
 */

export const DEPARTMENTS = ['Engineering', 'TRD', 'S&T'] as const;
export type Department = (typeof DEPARTMENTS)[number];

export const ZONES = [
  'Central Railway',
  'Northern Railway',
  'Southern Railway',
  'Eastern Railway',
  'Western Railway',
  'South Eastern Railway',
  'Northeast Frontier Railway',
  'South Central Railway',
] as const;
export type Zone = (typeof ZONES)[number];

export const DIVISIONS = [
  'Mumbai',
  'Pune',
  'Nagpur',
  'Delhi',
  'Ambala',
  'Lucknow',
  'Chennai',
  'Madurai',
  'Howrah',
  'Sealdah',
  'Ahmedabad',
  'Vadodara',
  'Guwahati',
  'Secunderabad',
  'Hyderabad',
] as const;
export type Division = (typeof DIVISIONS)[number];

export const ENGINEERING_ASSET_TYPES = [
  'Track Segment',
  'Rail Joint',
  'Point',
  'Bridge',
  'Level Crossing',
] as const;

export const TRD_ASSET_TYPES = [
  'OHE Mast',
  'OHE Section',
  'Isolator',
  'Transformer',
  'Catenary Equipment',
] as const;

export const SNT_ASSET_TYPES = [
  'Signal',
  'Point Machine',
  'Axle Counter',
  'Track Circuit',
  'Interlocking Equipment',
] as const;

export const ALL_ASSET_TYPES = [
  ...ENGINEERING_ASSET_TYPES,
  ...TRD_ASSET_TYPES,
  ...SNT_ASSET_TYPES,
] as const;
export type AssetType = (typeof ALL_ASSET_TYPES)[number];

export const CRITICALITY_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type CriticalityLevel = (typeof CRITICALITY_LEVELS)[number];

export const SEVERITY_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type SeverityLevel = (typeof SEVERITY_LEVELS)[number];

export const ASSET_STATUSES = [
  'OPERATIONAL',
  'DEGRADED',
  'UNDER_MAINTENANCE',
  'FAILED',
  'DECOMMISSIONED',
] as const;
export type AssetStatus = (typeof ASSET_STATUSES)[number];

export const TASK_STATUSES = [
  'PENDING',
  'SCHEDULED',
  'IN_PROGRESS',
  'COMPLETED',
  'DEFERRED',
  'CANCELLED',
] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const BLOCK_TYPES = ['TRACK', 'POWER', 'SIGNAL', 'COMBINED', 'NONE'] as const;
export type BlockType = (typeof BLOCK_TYPES)[number];

export const BLOCK_STATUSES = [
  'AVAILABLE',
  'REQUESTED',
  'RESERVED',
  'APPROVED',
  'CANCELLED',
] as const;
export type BlockStatus = (typeof BLOCK_STATUSES)[number];

export const TRAIN_TYPES = [
  'EXPRESS',
  'MAIL',
  'PASSENGER',
  'FREIGHT',
  'MEMU',
  'DEMU',
  'OTHER',
] as const;
export type TrainType = (typeof TRAIN_TYPES)[number];

export const TRAIN_PRIORITIES = ['HIGH', 'MEDIUM', 'LOW'] as const;
export type TrainPriority = (typeof TRAIN_PRIORITIES)[number];

export const RESOURCE_TYPES = [
  'CREW',
  'MACHINE',
  'EQUIPMENT',
  'INSPECTION_TEAM',
] as const;
export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const RESOURCE_STATUSES = [
  'AVAILABLE',
  'DEPLOYED',
  'UNDER_MAINTENANCE',
  'UNAVAILABLE',
] as const;
export type ResourceStatus = (typeof RESOURCE_STATUSES)[number];

export const BLOCK_SOURCES = ['MANUAL', 'SYSTEM', 'REQUESTED'] as const;
export type BlockSource = (typeof BLOCK_SOURCES)[number];

// ── Pagination defaults ──────────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ── Synthetic data disclaimer ────────────────────────────────────────────────
export const SYNTHETIC_DATA_DISCLAIMER =
  'Synthetic prototype data — not live Indian Railways data.';
