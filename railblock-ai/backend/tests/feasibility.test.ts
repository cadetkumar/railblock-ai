import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/database.js';
import { MaintenanceTask } from '../src/models/maintenanceTask.js';
import { BlockWindow } from '../src/models/blockWindow.js';

let app: ReturnType<typeof createApp>;
let taskId = 'test-task-1';
let blockId = 'test-block-1';

beforeAll(async () => {
  await connectDB();
  // Create sample task
  await MaintenanceTask.create({
    taskId,
    assetId: 'asset1',
    sectionId: 'sec1',
    department: 'Engineering',
    taskType: 'Inspection',
    description: 'Test task',
    severity: 5,
    assetCriticality: 5,
    safetyCritical: false,
    dueDate: new Date(),
    overdueDays: 0,
    estimatedDurationMinutes: 60,
    minimumDurationMinutes: 30,
    maximumDurationMinutes: 120,
    requiredBlockType: 'TRACK',
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'track1',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'wz1',
    status: 'PENDING',
  });
  // Create sample block window
  await BlockWindow.create({
    blockId,
    sectionId: 'sec1',
    trackId: 'track1',
    startTime: new Date(Date.now() + 60 * 60 * 1000), // +1h
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // +2h
    durationMinutes: 60,
    blockType: 'TRACK',
    powerAvailable: true,
    available: true,
    status: 'AVAILABLE',
    source: 'SYSTEM',
  });
  app = createApp();
});

afterAll(async () => {
  await MaintenanceTask.deleteOne({ taskId });
  await BlockWindow.deleteOne({ blockId });
  await disconnectDB();
});

describe('Feasibility API', () => {
  it('GET /api/v1/feasibility/:taskId/:blockId returns feasible result', async () => {
    const res = await request(app).get(`/api/v1/feasibility/${taskId}/${blockId}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    const data = res.body.data;
    expect(data).toBeDefined();
    expect(data.feasible).toBe(true);
    expect(data.checks).toBeDefined();
  });
});
