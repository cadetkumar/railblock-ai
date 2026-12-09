import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';

// Mock DB status
vi.mock('../../src/config/database', () => ({
  getDBStatus: vi.fn().mockReturnValue('connected'),
}));

const app = createApp();

describe('GET /health', () => {
  it('returns 200 and ok status when DB is connected', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
    expect(res.body.data.database).toBe('connected');
  });
});
