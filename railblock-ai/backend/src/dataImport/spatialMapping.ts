/**
 * Deterministic Spatial Mapping for SIH_99 Imported Data.
 *
 * Replaces hardcoded MOCKED values (trackId='TRACK-1', chainageStart=0,
 * chainageEnd=50, workZoneId='WZ-1') with deterministic values derived
 * from the section geometry, asset identity, and department.
 *
 * DISCLAIMER: This mapping creates SYNTHETIC spatial relationships for
 * prototype evaluation. It does NOT represent real Indian Railways geography
 * or operational assignments.
 *
 * Design principles:
 *   - Deterministic: same input always produces same output (hash-based)
 *   - Section-aware: uses section.numberOfTracks and section.distanceKm
 *   - Department-aware: Engineering→Track-level, TRD→OHE near track,
 *     S&T→Signal equipment near track
 *   - Cross-department compatible: tasks on the same section share tracks
 *     so they CAN be grouped into the same block
 */

import crypto from 'crypto';

/**
 * Deterministic hash of a string to an integer in [0, max).
 * Uses MD5 for speed — NOT for security.
 */
function hashToInt(input: string, max: number): number {
  const hash = crypto.createHash('md5').update(input).digest('hex');
  return parseInt(hash.substring(0, 8), 16) % max;
}

/**
 * Assign a track ID based on section, asset, and department.
 *
 * Convention:
 *   - Engineering assets are distributed across all tracks
 *   - TRD (Traction) assets are placed on the same track as the
 *     engineering asset they serve (derived from asset_id proximity)
 *   - S&T (Signalling) assets are placed on the same track as
 *     the nearest engineering asset
 *
 * For single-track sections, everything is on TRACK-1.
 */
export function assignTrackId(
  sectionId: string,
  assetId: string,
  department: string,
  numberOfTracks: number,
): string {
  const trackCount = Math.max(1, Math.min(numberOfTracks, 4));

  if (trackCount === 1) {
    return `${sectionId}-TRACK-1`;
  }

  // For multi-track: distribute by asset_id hash within the section
  // All departments use the same hash key so related assets land on the same track
  const trackIndex = hashToInt(`${sectionId}:${assetId}`, trackCount) + 1;
  return `${sectionId}-TRACK-${trackIndex}`;
}

/**
 * Assign chainage values based on section distance and asset identity.
 *
 * Distributes assets evenly along the section length using a hash.
 * Each asset gets a ~200m work zone width.
 */
export function assignChainage(
  sectionId: string,
  assetId: string,
  sectionDistanceKm: number,
): { chainageStart: number; chainageEnd: number } {
  const totalMeters = Math.round(sectionDistanceKm * 1000);
  const workZoneWidth = 200; // meters

  // Place asset at a deterministic position along the section
  const position = hashToInt(`${sectionId}:chainage:${assetId}`, Math.max(1, totalMeters - workZoneWidth));

  return {
    chainageStart: position,
    chainageEnd: Math.min(position + workZoneWidth, totalMeters),
  };
}

/**
 * Assign a work zone ID based on section and chainage.
 *
 * Divides each section into ~2km work zones.
 */
export function assignWorkZoneId(
  sectionId: string,
  chainageStart: number,
  sectionDistanceKm: number,
): string {
  const zoneWidthMeters = 2000; // 2km per zone
  const totalMeters = Math.round(sectionDistanceKm * 1000);
  const zoneCount = Math.max(1, Math.ceil(totalMeters / zoneWidthMeters));
  const zoneIndex = Math.min(Math.floor(chainageStart / zoneWidthMeters) + 1, zoneCount);
  return `${sectionId}-WZ-${zoneIndex}`;
}

/**
 * Derive blockType from the departments_involved string in block history.
 *
 * Convention:
 *   - Engineering only → 'TRACK'
 *   - Traction only → 'POWER'
 *   - Signalling only → 'SIGNAL'
 *   - Multiple departments → 'COMBINED'
 */
export function deriveBlockType(departmentsInvolved: string): string {
  const depts = departmentsInvolved.split(',').map(d => d.trim().toLowerCase());
  const hasEng = depts.some(d => d === 'engineering');
  const hasTrc = depts.some(d => d === 'traction');
  const hasSig = depts.some(d => d === 'signalling');

  const count = [hasEng, hasTrc, hasSig].filter(Boolean).length;
  if (count > 1) return 'COMBINED';
  if (hasTrc) return 'POWER';
  if (hasSig) return 'SIGNAL';
  return 'TRACK'; // default / engineering-only
}

/**
 * Derive powerAvailable from blockType.
 *
 * Convention:
 *   - TRACK blocks: power is OFF (track work requires power isolation) → false
 *   - POWER blocks: power is available for traction work → true
 *   - SIGNAL blocks: power remains on (signalling work doesn't require power off) → true
 *   - COMBINED blocks: power available (multi-department coordination) → true
 */
export function derivePowerAvailable(blockType: string): boolean {
  return blockType !== 'TRACK';
}

/**
 * Derive a deterministic conditionScore from severity and criticality.
 *
 * Higher severity/criticality → lower condition (asset in worse shape).
 * Range: 10-90.
 */
export function deriveConditionScore(severity: number, criticality: string): number {
  const critMap: Record<string, number> = { 'CRITICAL': 4, 'HIGH': 3, 'MEDIUM': 2, 'LOW': 1 };
  const critValue = critMap[criticality.toUpperCase()] ?? 2;

  // severity is 1(critical)-5(minor) in SIH_99 scale
  // Lower severity number = more critical = worse condition
  const rawScore = ((5 - severity) * 10 + (4 - critValue) * 10);
  return Math.max(10, Math.min(90, 90 - rawScore));
}

/**
 * Assign a block's trackId based on its section, blockId, departments, and section tracks.
 *
 * For COMBINED blocks, assign to the most common track (TRACK-1).
 * For single-department blocks, use a hash to distribute across available tracks.
 */
export function assignBlockTrackId(
  sectionId: string,
  blockId: string,
  blockType: string,
  numberOfTracks: number,
): string {
  const trackCount = Math.max(1, Math.min(numberOfTracks, 4));

  if (trackCount === 1 || blockType === 'COMBINED') {
    return `${sectionId}-TRACK-1`;
  }

  const trackIndex = hashToInt(`${sectionId}:block:${blockId}`, trackCount) + 1;
  return `${sectionId}-TRACK-${trackIndex}`;
}
