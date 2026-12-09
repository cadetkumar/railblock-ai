import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';
import * as assetService from '../../src/services/asset.service';

vi.mock('../../src/services/asset.service');

const app = createApp();

describe('GET /api/v1/assets', () => {
  it('returns a paginated list of assets', async () => {
    vi.mocked(assetService.listAssets).mockResolvedValue({
      data: [{ assetId: 'ASSET-001', assetName: 'Test Asset' }] as any,
      pagination: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
    });

    const res = await request(app).get('/api/v1/assets');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(1);
  });
});
