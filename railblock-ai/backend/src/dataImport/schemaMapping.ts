import { ExternalMaintenanceTask, ExternalSection, ExternalBlockHistory } from './external.types.js';
import type { IMaintenanceTask, IAsset, ISection, IBlockWindow } from '../types/railway.js';
import { Department, AssetType, BlockType, TaskStatus, BlockStatus, Zone } from '../constants/railway.constants.js';

export function mapSeverity(severity: number): number {
  // SIH 99: 1 is critical, 5 is minor
  // RailBlock: 1-10 (10 is critical)
  const map: Record<number, number> = {
    1: 10,
    2: 8,
    3: 6,
    4: 4,
    5: 2,
  };
  return map[severity] ?? 5;
}

export function mapCriticality(crit: string): number {
  const map: Record<string, number> = {
    'CRITICAL': 10,
    'HIGH': 7,
    'MEDIUM': 5,
    'LOW': 2,
  };
  return map[crit.toUpperCase()] ?? 5;
}

export function getBlockType(t: ExternalMaintenanceTask): BlockType {
  if (t.power_block_required) return 'POWER';
  if (t.signal_block_required) return 'SIGNAL';
  if (t.track_block_required) return 'TRACK';
  return 'TRACK'; // default fallback
}

export function mapStatus(status: string): TaskStatus {
  const map: Record<string, TaskStatus> = {
    'Pending': 'PENDING',
    'Scheduled': 'SCHEDULED',
    'In Progress': 'IN_PROGRESS',
    'Completed': 'COMPLETED',
    'Cancelled': 'CANCELLED'
  };
  return map[status] ?? 'PENDING';
}

export function mapZone(zone: string): Zone {
  const validZones = [
    'Central Railway', 'Northern Railway', 'Southern Railway', 
    'Eastern Railway', 'Western Railway', 'South Eastern Railway', 
    'Northeast Frontier Railway', 'South Central Railway'
  ];
  return validZones.includes(zone) ? (zone as Zone) : 'Central Railway';
}
