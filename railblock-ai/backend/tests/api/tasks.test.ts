import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';
import * as taskService from '../../src/services/task.service';

vi.mock('../../src/services/task.service');

const app = createApp();

describe('GET /api/v1/tasks', () => {
  it('returns a paginated list of tasks', async () => {
    vi.mocked(taskService.listTasks).mockResolvedValue({
      data: [{ taskId: 'TASK-001' }] as any,
      pagination: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
    });

    const res = await request(app).get('/api/v1/tasks');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(1);
  });
});

describe('GET /api/v1/tasks?department=Engineering', () => {
  it('passes query parameters to service', async () => {
    vi.mocked(taskService.listTasks).mockResolvedValue({
      data: [] as any,
      pagination: { page: 1, pageSize: 20, total: 0, totalPages: 0 },
    });

    await request(app).get('/api/v1/tasks?department=Engineering');
    expect(taskService.listTasks).toHaveBeenCalledWith(expect.objectContaining({ department: 'Engineering' }));
  });
});
