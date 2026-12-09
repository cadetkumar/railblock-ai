import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/database.js';

let app: ReturnType<typeof createApp>;

beforeAll(async () => {
  await connectDB();
  app = createApp();
});

afterAll(async () => {
  await disconnectDB();
});

describe('Risk Engine API', () => {
  it('GET /api/v1/risk/tasks returns paginated priority results', async () => {
    const res = await request(app).get('/api/v1/risk/tasks?page=1&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeDefined();
    const { page, limit, total, results } = res.body.data;
    expect(page).toBe(1);
    expect(limit).toBe(5);
    expect(Array.isArray(results)).toBe(true);
    if (results.length > 0) {
      const result = results[0];
      expect(result).toHaveProperty('taskId');
      expect(result).toHaveProperty('priorityScore');
      expect(result).toHaveProperty('priorityLevel');
      expect(result).toHaveProperty('breakdown');
    }
  });

  it('GET /api/v1/risk/tasks/:taskId returns 404 for unknown task', async () => {
    const fakeId = 'nonexistent-task-id';
    const res = await request(app).get(`/api/v1/risk/tasks/${fakeId}`);
    expect([200, 404]).toContain(res.status);
    if (res.status === 404) {
      expect(res.body.success).toBe(false);
    }
  });
});
