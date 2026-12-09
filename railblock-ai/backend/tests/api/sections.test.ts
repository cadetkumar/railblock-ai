import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';
import * as sectionService from '../../src/services/section.service';

vi.mock('../../src/services/section.service');

const app = createApp();

describe('GET /api/v1/sections', () => {
  it('returns a paginated list of sections', async () => {
    const mockData = [
      { sectionId: 'SEC-001', sectionName: 'Test Section' }
    ];
    vi.mocked(sectionService.listSections).mockResolvedValue({
      data: mockData as any,
      pagination: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
    });

    const res = await request(app).get('/api/v1/sections');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.pagination.total).toBe(1);
  });
});

describe('POST /api/v1/sections', () => {
  it('creates a new section', async () => {
    const newSection = {
      sectionId: 'SEC-002',
      sectionName: 'New Section',
      fromStation: 'Station A',
      toStation: 'Station B',
      division: 'Mumbai',
      zone: 'Central Railway',
      distanceKm: 50,
      numberOfTracks: 2,
      electrified: true,
      active: true,
    };

    vi.mocked(sectionService.createSection).mockResolvedValue(newSection as any);

    const res = await request(app).post('/api/v1/sections').send(newSection);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.sectionId).toBe('SEC-002');
  });

  it('validates section inputs', async () => {
    const invalidSection = { sectionId: '' }; // missing fields
    const res = await request(app).post('/api/v1/sections').send(invalidSection);
    expect(res.status).toBe(422);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
