/**
 * RailBlock AI — Phase 1
 * Tests: MaintenanceTask Zod validator
 */

import { describe, it, expect } from 'vitest';
import { CreateTaskSchema } from '../../src/validators/task.validator';

const validTask = {
  taskId: 'TASK-001',
  assetId: 'ASSET-001',
  sectionId: 'SEC-001',
  department: 'Engineering',
  taskType: 'Track Inspection',
  description: 'Routine track inspection',
  severity: 5,
  assetCriticality: 6,
  safetyCritical: false,
  dueDate: new Date('2026-10-01'),
  overdueDays: 0,
  estimatedDurationMinutes: 120,
  minimumDurationMinutes: 60,
  maximumDurationMinutes: 180,
  requiredBlockType: 'TRACK',
  powerIsolationRequired: false,
  trackIsolationRequired: true,
  preferredStartTime: '02:00',
  preferredEndTime: '06:00',
  trackId: 'SEC-001-T1',
  chainageStart: 100,
  chainageEnd: 150,
  workZoneId: 'WZ-SEC-001-A',
  status: 'PENDING',
};

describe('CreateTaskSchema', () => {
  it('accepts a valid task', () => {
    const result = CreateTaskSchema.safeParse(validTask);
    expect(result.success).toBe(true);
  });

  describe('severity validation', () => {
    it('rejects severity below 1', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, severity: 0 });
      expect(result.success).toBe(false);
    });

    it('rejects severity above 10', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, severity: 11 });
      expect(result.success).toBe(false);
    });

    it('accepts severity = 1', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, severity: 1 });
      expect(result.success).toBe(true);
    });

    it('accepts severity = 10', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, severity: 10 });
      expect(result.success).toBe(true);
    });
  });

  describe('assetCriticality validation', () => {
    it('rejects criticality below 1', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, assetCriticality: 0 });
      expect(result.success).toBe(false);
    });

    it('rejects criticality above 10', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, assetCriticality: 11 });
      expect(result.success).toBe(false);
    });
  });

  describe('duration validation', () => {
    it('rejects minimumDuration > estimatedDuration', () => {
      const result = CreateTaskSchema.safeParse({
        ...validTask,
        minimumDurationMinutes: 200,
        estimatedDurationMinutes: 120,
        maximumDurationMinutes: 180,
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const issues = result.error.issues.map((i) => i.message);
        expect(issues.some((m) => m.includes('minimumDurationMinutes'))).toBe(true);
      }
    });

    it('rejects estimatedDuration > maximumDuration', () => {
      const result = CreateTaskSchema.safeParse({
        ...validTask,
        minimumDurationMinutes: 60,
        estimatedDurationMinutes: 250,
        maximumDurationMinutes: 180,
      });
      expect(result.success).toBe(false);
    });

    it('accepts min <= estimated <= max', () => {
      const result = CreateTaskSchema.safeParse({
        ...validTask,
        minimumDurationMinutes: 60,
        estimatedDurationMinutes: 120,
        maximumDurationMinutes: 180,
      });
      expect(result.success).toBe(true);
    });

    it('rejects zero duration', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, estimatedDurationMinutes: 0 });
      expect(result.success).toBe(false);
    });
  });

  describe('chainage validation', () => {
    it('rejects negative chainageStart', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, chainageStart: -1 });
      expect(result.success).toBe(false);
    });

    it('rejects chainageEnd < chainageStart', () => {
      const result = CreateTaskSchema.safeParse({
        ...validTask,
        chainageStart: 200,
        chainageEnd: 100,
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const issues = result.error.issues.map((i) => i.message);
        expect(issues.some((m) => m.includes('chainageEnd'))).toBe(true);
      }
    });

    it('accepts chainageEnd === chainageStart', () => {
      const result = CreateTaskSchema.safeParse({
        ...validTask,
        chainageStart: 100,
        chainageEnd: 100,
      });
      expect(result.success).toBe(true);
    });
  });

  describe('time range validation', () => {
    it('rejects preferredEndTime <= preferredStartTime', () => {
      const result = CreateTaskSchema.safeParse({
        ...validTask,
        preferredStartTime: '06:00',
        preferredEndTime: '02:00',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const issues = result.error.issues.map((i) => i.message);
        expect(issues.some((m) => m.includes('preferredEndTime'))).toBe(true);
      }
    });

    it('rejects invalid time format', () => {
      const result = CreateTaskSchema.safeParse({
        ...validTask,
        preferredStartTime: '25:00',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('enum validation', () => {
    it('rejects invalid department', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, department: 'IT' });
      expect(result.success).toBe(false);
    });

    it('rejects invalid status', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, status: 'UNKNOWN' });
      expect(result.success).toBe(false);
    });

    it('rejects invalid requiredBlockType', () => {
      const result = CreateTaskSchema.safeParse({ ...validTask, requiredBlockType: 'INVALID' });
      expect(result.success).toBe(false);
    });

    it('accepts all valid departments', () => {
      for (const dept of ['Engineering', 'TRD', 'S&T']) {
        const result = CreateTaskSchema.safeParse({ ...validTask, department: dept });
        expect(result.success).toBe(true);
      }
    });

    it('accepts all valid block types', () => {
      for (const bt of ['TRACK', 'POWER', 'SIGNAL', 'COMBINED', 'NONE']) {
        const result = CreateTaskSchema.safeParse({ ...validTask, requiredBlockType: bt });
        expect(result.success).toBe(true);
      }
    });
  });
});
