/**
 * RailBlock AI — Phase 1
 * Tests: BlockWindow Zod validator
 */

import { describe, it, expect } from 'vitest';
import { CreateBlockSchema } from '../../src/validators/block.validator';

const validBlock = {
  blockId: 'BLK-001',
  sectionId: 'SEC-001',
  trackId: 'SEC-001-T1',
  startTime: new Date('2026-10-01T02:00:00.000Z'),
  endTime: new Date('2026-10-01T06:00:00.000Z'),
  durationMinutes: 240,
  blockType: 'TRACK',
  powerAvailable: false,
  available: true,
  status: 'AVAILABLE',
  source: 'SYSTEM',
};

describe('CreateBlockSchema', () => {
  it('accepts a valid block', () => {
    const result = CreateBlockSchema.safeParse(validBlock);
    expect(result.success).toBe(true);
  });

  describe('time and duration validation', () => {
    it('rejects endTime <= startTime', () => {
      const result = CreateBlockSchema.safeParse({
        ...validBlock,
        startTime: new Date('2026-10-01T06:00:00.000Z'),
        endTime: new Date('2026-10-01T02:00:00.000Z'),
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const issues = result.error.issues.map((i) => i.message);
        expect(issues.some((m) => m.includes('endTime must be after startTime'))).toBe(true);
      }
    });

    it('rejects duration mismatch', () => {
      const result = CreateBlockSchema.safeParse({
        ...validBlock,
        durationMinutes: 120, // Should be 240
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const issues = result.error.issues.map((i) => i.message);
        expect(issues.some((m) => m.includes('durationMinutes'))).toBe(true);
      }
    });

    it('accepts valid duration', () => {
      const result = CreateBlockSchema.safeParse({
        ...validBlock,
        startTime: new Date('2026-10-01T10:00:00.000Z'),
        endTime: new Date('2026-10-01T11:00:00.000Z'),
        durationMinutes: 60,
      });
      expect(result.success).toBe(true);
    });
  });

  describe('enum validation', () => {
    it('rejects invalid blockType', () => {
      const result = CreateBlockSchema.safeParse({ ...validBlock, blockType: 'INVALID' });
      expect(result.success).toBe(false);
    });

    it('rejects invalid status', () => {
      const result = CreateBlockSchema.safeParse({ ...validBlock, status: 'UNKNOWN' });
      expect(result.success).toBe(false);
    });
  });
});
