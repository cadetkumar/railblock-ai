/**
 * RailBlock AI — Phase 1
 * TypeScript domain types derived from Mongoose document shapes.
 */

import type {
  Department,
  AssetType,
  AssetStatus,
  TaskStatus,
  BlockType,
  BlockStatus,
  TrainType,
  TrainPriority,
  ResourceType,
  ResourceStatus,
  BlockSource,
  Zone,
} from '../constants/railway.constants.js';

export interface ISection {
  sectionId: string;
  sectionName: string;
  fromStation: string;
  toStation: string;
  division: string;
  zone: Zone;
  distanceKm: number;
  numberOfTracks: number;
  electrified: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAsset {
  assetId: string;
  sectionId: string;
  department: Department;
  assetType: AssetType;
  assetName: string;
  trackId: string;
  chainage: number;
  criticality: number;
  conditionScore: number;
  installationDate: Date;
  lastMaintenanceDate: Date;
  nextDueDate: Date;
  status: AssetStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMaintenanceTask {
  taskId: string;
  assetId: string;
  sectionId: string;
  department: Department;
  taskType: string;
  description: string;
  severity: number;
  assetCriticality: number;
  safetyCritical: boolean;
  dueDate: Date;
  overdueDays: number;
  estimatedDurationMinutes: number;
  minimumDurationMinutes: number;
  maximumDurationMinutes: number;
  requiredBlockType: BlockType;
  powerIsolationRequired: boolean;
  trackIsolationRequired: boolean;
  preferredStartTime: string;
  preferredEndTime: string;
  trackId: string;
  chainageStart: number;
  chainageEnd: number;
  workZoneId: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITrain {
  trainId: string;
  trainName: string;
  trainType: TrainType;
  sectionId: string;
  trackId: string;
  entryTime: Date;
  exitTime: Date;
  priority: TrainPriority;
  isPassenger: boolean;
  isFreight: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBlockWindow {
  blockId: string;
  sectionId: string;
  trackId: string;
  startTime: Date;
  endTime: Date;
  durationMinutes: number;
  blockType: BlockType;
  powerAvailable: boolean;
  available: boolean;
  status: BlockStatus;
  source: BlockSource;
  createdAt: Date;
  updatedAt: Date;
}

export interface IResource {
  resourceId: string;
  department: Department;
  resourceType: ResourceType;
  resourceName: string;
  capacity: number;
  availableFrom: Date;
  availableUntil: Date;
  sectionId: string;
  status: ResourceStatus;
  createdAt: Date;
  updatedAt: Date;
}
