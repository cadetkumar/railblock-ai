import { describe, it, expect } from 'vitest';
import { 
  validateExternalSection, 
  validateExternalMaintenanceTask, 
  validateExternalBlockHistory 
} from '../src/dataImport/validateExternalData.js';
import { 
  normalizeSection, 
  normalizeMaintenanceTask, 
  normalizeBlockWindow 
} from '../src/dataImport/normalizeExternalData.js';
import { Department } from '../src/constants/railway.constants.js';
import { mapSeverity, mapCriticality } from '../src/dataImport/schemaMapping.js';
import {
  assignTrackId,
  assignChainage,
  assignWorkZoneId,
  deriveBlockType,
  derivePowerAvailable,
  deriveConditionScore,
} from '../src/dataImport/spatialMapping.js';

describe('Data Import Schema Mapping & Validation', () => {
  it('should map severity correctly', () => {
    expect(mapSeverity(1)).toBe(10);
    expect(mapSeverity(5)).toBe(2);
  });

  it('should map criticality correctly', () => {
    expect(mapCriticality('CRITICAL')).toBe(10);
    expect(mapCriticality('LOW')).toBe(2);
  });

  it('should validate and normalize external section', () => {
    const ext = {
      section_id: 'SEC-1',
      section_name: 'Test',
      source_station: 'A',
      destination_station: 'B',
      division: 'Mumbai',
      zone: 'Central Railway',
      distance_km: 10,
      number_of_tracks: 2,
      electrified: true
    };
    const valid = validateExternalSection(ext);
    const normalized = normalizeSection(valid);
    expect(normalized.sectionId).toBe('SEC-1');
    expect(normalized.distanceKm).toBe(10);
    expect(normalized.zone).toBe('Central Railway');
  });

  it('should validate and normalize external maintenance task with spatial mapping', () => {
    // First normalize section to populate geometry cache
    normalizeSection({
      section_id: 'SEC-1',
      section_name: 'Test',
      source_station: 'A',
      destination_station: 'B',
      distance_km: 10,
      number_of_tracks: 2,
      electrified: true,
    });

    const ext = {
      task_id: 'TASK-1',
      asset_id: 'ASSET-1',
      section_id: 'SEC-1',
      task_type: 'Repair',
      defect_type: 'Broken',
      severity: 1, // mapping to 10
      criticality: 'CRITICAL', // mapping to 10
      reported_date: '2024-03-02',
      due_date: '2024-03-10',
      estimated_duration_hours: 2,
      safety_impact: 'HIGH',
      status: 'Pending',
      track_block_required: true,
    };
    const valid = validateExternalMaintenanceTask(ext);
    const normalized = normalizeMaintenanceTask(valid, 'Engineering' as Department);
    
    expect(normalized.taskId).toBe('TASK-1');
    expect(normalized.severity).toBe(10);
    expect(normalized.assetCriticality).toBe(10);
    expect(normalized.estimatedDurationMinutes).toBe(120);
    expect(normalized.safetyCritical).toBe(true);
    expect(normalized.status).toBe('PENDING');
    // Spatial mapping: trackId should be deterministic, not 'TRACK-1'
    expect(normalized.trackId).toMatch(/^SEC-1-TRACK-\d+$/);
    // Chainage should be within section range (10km = 10000m)
    expect(normalized.chainageStart).toBeGreaterThanOrEqual(0);
    expect(normalized.chainageEnd).toBeLessThanOrEqual(10000);
    expect(normalized.chainageEnd).toBeGreaterThan(normalized.chainageStart);
    // WorkZoneId should be deterministic
    expect(normalized.workZoneId).toMatch(/^SEC-1-WZ-\d+$/);
  });

  it('should reject malformed CSV rows', () => {
    const ext = {
      section_id: '', // invalid
      section_name: 'Test',
      distance_km: -5 // invalid
    };
    expect(() => validateExternalSection(ext)).toThrow();
  });
});

describe('Spatial Mapping', () => {
  it('should assign deterministic trackIds', () => {
    const t1 = assignTrackId('SEC001', 'AST0001', 'Engineering', 3);
    const t2 = assignTrackId('SEC001', 'AST0001', 'Engineering', 3);
    expect(t1).toBe(t2); // deterministic
    expect(t1).toMatch(/^SEC001-TRACK-[1-3]$/);
  });

  it('should return single track for single-track section', () => {
    const t = assignTrackId('SEC010', 'AST0100', 'Engineering', 1);
    expect(t).toBe('SEC010-TRACK-1');
  });

  it('should compute chainage within section bounds', () => {
    const c = assignChainage('SEC001', 'AST0001', 20);
    expect(c.chainageStart).toBeGreaterThanOrEqual(0);
    expect(c.chainageEnd).toBeLessThanOrEqual(20000);
    expect(c.chainageEnd - c.chainageStart).toBe(200);
  });

  it('should assign work zones based on chainage', () => {
    const wz = assignWorkZoneId('SEC001', 500, 20);
    expect(wz).toBe('SEC001-WZ-1');
    const wz2 = assignWorkZoneId('SEC001', 3500, 20);
    expect(wz2).toBe('SEC001-WZ-2');
  });

  it('should derive blockType from departments_involved', () => {
    expect(deriveBlockType('Engineering')).toBe('TRACK');
    expect(deriveBlockType('Traction')).toBe('POWER');
    expect(deriveBlockType('Signalling')).toBe('SIGNAL');
    expect(deriveBlockType('Engineering,Traction')).toBe('COMBINED');
    expect(deriveBlockType('Engineering,Signalling,Traction')).toBe('COMBINED');
  });

  it('should derive powerAvailable from blockType', () => {
    expect(derivePowerAvailable('TRACK')).toBe(false);
    expect(derivePowerAvailable('POWER')).toBe(true);
    expect(derivePowerAvailable('SIGNAL')).toBe(true);
    expect(derivePowerAvailable('COMBINED')).toBe(true);
  });

  it('should derive conditionScore from severity and criticality', () => {
    const critical = deriveConditionScore(1, 'CRITICAL');
    const minor = deriveConditionScore(5, 'LOW');
    expect(critical).toBeLessThan(minor); // worse condition for critical
    expect(critical).toBeGreaterThanOrEqual(10);
    expect(minor).toBeLessThanOrEqual(90);
  });

  it('should not create false cross-department compatibility with random trackId', () => {
    // Same asset on same section should get same track regardless of department label
    const engTrack = assignTrackId('SEC001', 'AST0001', 'Engineering', 3);
    const trdTrack = assignTrackId('SEC001', 'AST0001', 'TRD', 3);
    const sntTrack = assignTrackId('SEC001', 'AST0001', 'S&T', 3);
    // All should be the same — the hash is based on section+asset, not department
    expect(engTrack).toBe(trdTrack);
    expect(trdTrack).toBe(sntTrack);
  });
});
