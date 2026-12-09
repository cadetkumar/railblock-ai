import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';
import * as blockService from '../../src/services/block.service';

vi.mock('../../src/services/block.service');

const app = createApp();

describe('GET /api/v1/blocks', () => {
  it('returns a paginated list of blocks', async () => {
    vi.mocked(blockService.listBlocks).mockResolvedValue({
      data: [{ blockId: 'BLK-001' }] as any,
      pagination: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
    });

    const res = await request(app).get('/api/v1/blocks');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(1);
  });
});
