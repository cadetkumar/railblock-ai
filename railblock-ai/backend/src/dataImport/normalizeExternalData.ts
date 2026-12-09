import { ExternalMaintenanceTask, ExternalSection, ExternalBlockHistory } from './external.types.js';
import { mapSeverity, mapCriticality, getBlockType, mapStatus, mapZone } from './schemaMapping.js';
import { Department, AssetType, BlockStatus, BlockSource, AssetStatus } from '../constants/railway.constants.js';
import {
  assignTrackId,
  assignChainage,
  assignWorkZoneId,
  deriveBlockType,
  derivePowerAvailable,
  deriveConditionScore,
  assignBlockTrackId,
} from './spatialMapping.js';

function computeOverdueDays(dueDateStr: string): number {
  const due = new Date(dueDateStr);
  const now = new Date();
  const diffTime = now.getTime() - due.getTime();
  if (diffTime > 0) {
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }
  return 0;
}


function mapAssetType(extType: string | undefined, defaultType: string): string {
  if (!extType) return defaultType;
  const t = extType.toLowerCase();
  
  if (t.includes('signal') || t.includes('axle') || t.includes('circuit')) return 'Signal';
  if (t.includes('point')) return 'Point Machine';
  if (t.includes('interlocking') || t.includes('relay') || t.includes('communication')) return 'Interlocking Equipment';
  
  if (t.includes('ohe') || t.includes('catenary') || t.includes('pantograph') || t.includes('feeder') || t.includes('sectioning')) return 'OHE Section';
  if (t.includes('transformer') || t.includes('switchgear') || t.includes('insulator')) return 'Transformer';
  
  if (t.includes('track') || t.includes('rail')) return 'Track Segment';
  if (t.includes('bridge')) return 'Bridge';
  if (t.includes('crossing')) return 'Level Crossing';
  
  return defaultType;
}

/**
 * Section geometry lookup used during normalization.
 * Must be populated before normalizing tasks/assets/blocks.
 */
export interface SectionGeometry {
  numberOfTracks: number;
  distanceKm: number;
}

/** Section geometry cache — populated by normalizeSection calls. */
const sectionGeometryCache: Record<string, SectionGeometry> = {};

export function getSectionGeometry(sectionId: string): SectionGeometry {
  return sectionGeometryCache[sectionId] ?? { numberOfTracks: 2, distanceKm: 20 };
}

export function normalizeSection(ext: ExternalSection) {
  // Cache geometry for later use by task/asset/block normalization
  sectionGeometryCache[ext.section_id] = {
    numberOfTracks: ext.number_of_tracks,
    distanceKm: ext.distance_km,
  };

  return {
    sectionId: ext.section_id,
    sectionName: ext.section_name,
    fromStation: ext.source_station,
    toStation: ext.destination_station,
    division: ext.division || 'Mumbai',
    zone: mapZone(ext.zone || 'Central Railway'),
    distanceKm: ext.distance_km,
    numberOfTracks: ext.number_of_tracks,
    electrified: ext.electrified,
    active: true,
  };
}

export function normalizeAsset(ext: ExternalMaintenanceTask, department: Department, defaultAssetType: string) {
  const installDateStr = ext.inspection_date || new Date().toISOString();
  const geo = getSectionGeometry(ext.section_id);

  const trackId = assignTrackId(ext.section_id, ext.asset_id, department, geo.numberOfTracks);
  const { chainageStart } = assignChainage(ext.section_id, ext.asset_id, geo.distanceKm);
  const conditionScore = deriveConditionScore(ext.severity, ext.criticality);

  return {
    assetId: ext.asset_id,
    sectionId: ext.section_id,
    department,
    assetType: mapAssetType(ext.asset_type, defaultAssetType) as AssetType,
    assetName: `Imported Asset ${ext.asset_id}`,
    trackId,
    chainage: chainageStart,
    criticality: mapCriticality(ext.criticality),
    conditionScore,
    installationDate: new Date(installDateStr),
    lastMaintenanceDate: new Date(installDateStr),
    nextDueDate: new Date(ext.due_date),
    status: 'OPERATIONAL' as AssetStatus,
  };
}

export function normalizeMaintenanceTask(ext: ExternalMaintenanceTask, department: Department) {
  const durationMins = Math.round(ext.estimated_duration_hours * 60);
  const geo = getSectionGeometry(ext.section_id);

  const trackId = assignTrackId(ext.section_id, ext.asset_id, department, geo.numberOfTracks);
  const { chainageStart, chainageEnd } = assignChainage(ext.section_id, ext.asset_id, geo.distanceKm);
  const workZoneId = assignWorkZoneId(ext.section_id, chainageStart, geo.distanceKm);

  return {
    taskId: ext.task_id,
    assetId: ext.asset_id,
    sectionId: ext.section_id,
    department,
    taskType: ext.task_type,
    description: ext.defect_type,
    severity: mapSeverity(ext.severity),
    assetCriticality: mapCriticality(ext.criticality),
    safetyCritical: ext.safety_impact === 'HIGH',
    dueDate: new Date(ext.due_date),
    overdueDays: computeOverdueDays(ext.due_date),
    estimatedDurationMinutes: durationMins,
    minimumDurationMinutes: Math.round(durationMins * 0.8),
    maximumDurationMinutes: Math.round(durationMins * 1.5),
    requiredBlockType: getBlockType(ext),
    powerIsolationRequired: !!ext.power_block_required,
    trackIsolationRequired: !!ext.track_block_required,
    preferredStartTime: '00:00',
    preferredEndTime: '23:59',
    trackId,
    chainageStart,
    chainageEnd,
    workZoneId,
    status: mapStatus(ext.status),
  };
}

export function normalizeBlockWindow(ext: ExternalBlockHistory, departmentsInvolved?: string) {
  const startTime = new Date(`${ext.block_date}T${ext.block_start}:00Z`);
  const endTime = new Date(startTime.getTime() + ext.block_duration_hours * 60 * 60 * 1000);

  const blockType = departmentsInvolved
    ? deriveBlockType(departmentsInvolved)
    : 'TRACK';

  const geo = getSectionGeometry(ext.section_id);
  const trackId = assignBlockTrackId(ext.section_id, ext.block_id, blockType, geo.numberOfTracks);
  const powerAvailable = derivePowerAvailable(blockType);

  return {
    blockId: ext.block_id,
    sectionId: ext.section_id,
    trackId,
    startTime,
    endTime,
    durationMinutes: Math.round(ext.block_duration_hours * 60),
    blockType,
    powerAvailable,
    available: true,
    status: 'AVAILABLE' as BlockStatus,
    source: 'SYSTEM' as BlockSource,
  };
}
