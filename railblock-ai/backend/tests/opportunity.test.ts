import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/database.js';
import { MaintenanceTask } from '../src/models/maintenanceTask.js';
import { BlockWindow } from '../src/models/blockWindow.js';

let app: ReturnType<typeof createApp>;
const blockId = 'opp-block-1';
const feasibleTaskId = 'opp-task-feasible';
const infeasibleTaskId = 'opp-task-infeasible';

beforeAll(async () => {
  await connectDB();
  // Create a block window (TRACK type, 60 min duration)
  await BlockWindow.create({
    blockId,
    sectionId: 'secA',
    trackId: 'trackA',
    startTime: new Date(Date.now() + 60 * 60 * 1000), // +1h
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // +2h
    durationMinutes: 60,
    blockType: 'TRACK',
    powerAvailable: true,
    available: true,
    status: 'AVAILABLE',
    source: 'SYSTEM',
  });

  // Task that matches block (feasible)
  await MaintenanceTask.create({
    taskId: feasibleTaskId,
    assetId: 'assetA',
    sectionId: 'secA',
    department: 'Engineering',
    taskType: 'Inspection',
    description: 'Feasible task',
    severity: 5,
    assetCriticality: 5,
    safetyCritical: false,
    dueDate: new Date(),
    overdueDays: 0,
    estimatedDurationMinutes: 45,
    minimumDurationMinutes: 30,
    maximumDurationMinutes: 90,
    requiredBlockType: 'TRACK',
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'trackA',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'wzA',
    status: 'PENDING',
  });

  // Task with mismatching block type (infeasible)
  await MaintenanceTask.create({
    taskId: infeasibleTaskId,
    assetId: 'assetB',
    sectionId: 'secA',
    department: 'TRD',
    taskType: 'Repair',
    description: 'Infeasible block type',
    severity: 5,
    assetCriticality: 5,
    safetyCritical: false,
    dueDate: new Date(),
    overdueDays: 0,
    estimatedDurationMinutes: 45,
    minimumDurationMinutes: 30,
    maximumDurationMinutes: 90,
    requiredBlockType: 'POWER', // mismatched
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'trackA',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'wzA',
    status: 'PENDING',
  });

  app = createApp();
});

afterAll(async () => {
  await MaintenanceTask.deleteOne({ taskId: feasibleTaskId });
  await MaintenanceTask.deleteOne({ taskId: infeasibleTaskId });
  await BlockWindow.deleteOne({ blockId });
  await disconnectDB();
});

describe('Opportunity API', () => {
  it('GET /api/v1/opportunity/:blockId returns correct opportunity metrics', async () => {
    const res = await request(app).get(`/api/v1/opportunity/${blockId}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    const data = res.body.data;
    expect(data.blockId).toBe(blockId);
    expect(data.totalTasksConsidered).toBeGreaterThanOrEqual(2);
    expect(data.feasibleTaskCount).toBe(1); // only one feasible
    // opportunityScore should be >0 but less than 100 because only one of two tasks is feasible
    console.log('SCORE', data);
    expect(data.opportunityScore).toBeGreaterThan(0);
    expect(data.opportunityScore).toBeLessThan(100);
    // detailed tasks array should be present
    expect(Array.isArray(data.tasks)).toBe(true);
    expect(data.tasks?.length).toBe(1);
    expect(data.tasks?.[0].taskId).toBe(feasibleTaskId);
  });
});
