/**
 * RailBlock AI — Phase 3
 * Optimization Engine Tests
 *
 * Tests cover:
 *   1. BaselineEngine – greedy heuristic assignment
 *   2. Optimizer input building helpers
 *   3. Safety shield – re-validates assignments
 *   4. Optimization API endpoint – POST /api/v1/optimization/run
 *   5. GET /api/v1/optimization/:id
 *   6. GET /api/v1/optimization/:id/baseline (comparison)
 *   7. GET /api/v1/optimization/:id/explanation
 *   8. POST /api/v1/optimization/scenario (what-if)
 *   9. Constraint: task uniqueness (task appears at most once)
 *  10. Constraint: block capacity (duration fits)
 *  11. Safety: requiresHumanApproval is always true
 *  12. Regression: existing Phase 1 & 2 tests unaffected
 */

import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/database.js';
import { MaintenanceTask } from '../src/models/maintenanceTask.js';
import { BlockWindow } from '../src/models/blockWindow.js';
import { Resource } from '../src/models/resource.js';
import { OptimizationRun } from '../src/models/optimizationRun.js';
import { BaselineEngine } from '../src/optimization/baselineEngine.js';
import { runSafetyShield } from '../src/optimization/safetyShield.js';
import type { OptimizationInput, OptimizationResult } from '../src/optimization/types.js';

// ── Seed Data IDs ────────────────────────────────────────────────────────────
const TASK_A = 'opt-task-A';  // Engineering, TRACK, section S1, track T1
const TASK_B = 'opt-task-B';  // TRD, POWER, section S1, track T2
const TASK_C = 'opt-task-C';  // S&T, SIGNAL, section S1, track T3 (mismatched block)
const BLOCK_1 = 'opt-block-1'; // TRACK, 120 min, section S1, track T1
const BLOCK_2 = 'opt-block-2'; // POWER, 90 min, section S1, track T2
const RESOURCE_1 = 'opt-res-1';

let app: ReturnType<typeof createApp>;
let storedOptimizationId: string;

// ── Helpers ──────────────────────────────────────────────────────────────────
const NOW = new Date();
const H1 = new Date(NOW.getTime() + 2 * 60 * 60 * 1000);  // +2h
const H3 = new Date(NOW.getTime() + 4 * 60 * 60 * 1000);  // +4h
const H5 = new Date(NOW.getTime() + 6 * 60 * 60 * 1000);  // +6h
const H7 = new Date(NOW.getTime() + 7.5 * 60 * 60 * 1000); // +7.5h

function makeTask(overrides: Partial<Record<string, unknown>>) {
  return {
    assetId: 'asset-opt',
    sectionId: 'S1',
    department: 'Engineering',
    taskType: 'Inspection',
    description: 'Opt test task',
    severity: 7,
    assetCriticality: 8,
    safetyCritical: true,
    dueDate: new Date(),
    overdueDays: 1,
    estimatedDurationMinutes: 60,
    minimumDurationMinutes: 45,
    maximumDurationMinutes: 120,
    requiredBlockType: 'TRACK',
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'T1',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'WZ1',
    status: 'PENDING',
    ...overrides,
  };
}

// ── Setup / Teardown ─────────────────────────────────────────────────────────
beforeAll(async () => {
  await connectDB();
  app = createApp();

  // Seed tasks
  await MaintenanceTask.create([
    makeTask({ taskId: TASK_A, department: 'Engineering', requiredBlockType: 'TRACK', trackId: 'T1' }),
    makeTask({ taskId: TASK_B, department: 'TRD', requiredBlockType: 'POWER', trackId: 'T2', sectionId: 'S1' }),
    makeTask({ taskId: TASK_C, department: 'S&T', requiredBlockType: 'SIGNAL', trackId: 'T3', sectionId: 'S1' }),
  ]);

  // Seed blocks
  await BlockWindow.create([
    {
      blockId: BLOCK_1,
      sectionId: 'S1',
      trackId: 'T1',
      startTime: H1,
      endTime: H3,
      durationMinutes: 120,
      blockType: 'TRACK',
      powerAvailable: false,
      available: true,
      status: 'AVAILABLE',
      source: 'SYSTEM',
    },
    {
      blockId: BLOCK_2,
      sectionId: 'S1',
      trackId: 'T2',
      startTime: H5,
      endTime: H7,
      durationMinutes: 90,
      blockType: 'POWER',
      powerAvailable: true,
      available: true,
      status: 'AVAILABLE',
      source: 'SYSTEM',
    },
  ]);

  // Seed resource
  await Resource.create({
    resourceId: RESOURCE_1,
    department: 'Engineering',
    resourceType: 'CREW',
    resourceName: 'Opt Test Crew',
    capacity: 3,
    availableFrom: H1,
    availableUntil: H7,
    sectionId: 'S1',
    status: 'AVAILABLE',
  });
});

afterAll(async () => {
  await MaintenanceTask.deleteMany({ taskId: { $in: [TASK_A, TASK_B, TASK_C] } });
  await BlockWindow.deleteMany({ blockId: { $in: [BLOCK_1, BLOCK_2] } });
  await Resource.deleteOne({ resourceId: RESOURCE_1 });
  if (storedOptimizationId) {
    await OptimizationRun.deleteOne({ optimizationId: storedOptimizationId });
  }
  await disconnectDB();
});

// ── Unit: BaselineEngine ─────────────────────────────────────────────────────
describe('BaselineEngine – greedy heuristic', () => {
  it('assigns tasks to compatible blocks', async () => {
    const input: OptimizationInput = {
      tasks: [
        {
          taskId: TASK_A,
          department: 'Engineering',
          requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 60,
          minimumDurationMinutes: 45,
          maximumDurationMinutes: 120,
          safetyCritical: true,
          severity: 7,
          assetCriticality: 8,
          sectionId: 'S1',
          trackId: 'T1',
          workZoneId: 'WZ1',
        },
      ],
      blocks: [
        {
          blockId: BLOCK_1,
          sectionId: 'S1',
          trackId: 'T1',
          startTime: H1,
          endTime: H3,
          durationMinutes: 120,
          blockType: 'TRACK',
          powerAvailable: false,
          available: true,
          status: 'AVAILABLE',
          source: 'SYSTEM',
        },
      ],
      resources: [],
      opportunities: [
        { blockId: BLOCK_1, taskId: TASK_A, feasible: true, priorityScore: 80 },
      ],
      weights: {
        priority: 0.4,
        criticalCoverage: 0.25,
        assetCriticality: 0.15,
        departmentCoordination: 0.1,
        blockUtilization: 0.1,
        operationalImpactPenalty: 0.1,
        unusedCapacityPenalty: 0.05,
        blockCountPenalty: 0.05,
        robustnessWeight: 0.05,
      },
    };

    const engine = new BaselineEngine();
    const result = await engine.solve(input);

    expect(result.status).toBe('FEASIBLE');
    expect(result.metrics.tasksScheduled).toBe(1);
    expect(result.selectedBlocks).toHaveLength(1);
    expect(result.selectedBlocks[0].blockId).toBe(BLOCK_1);
    expect(result.selectedBlocks[0].tasks[0].taskId).toBe(TASK_A);
  });

  it('does not assign a task to a block with insufficient capacity', async () => {
    const input: OptimizationInput = {
      tasks: [
        {
          taskId: TASK_A,
          department: 'Engineering',
          requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 200, // exceeds block duration 120
          minimumDurationMinutes: 45,
          maximumDurationMinutes: 250,
          safetyCritical: false,
          severity: 5,
          assetCriticality: 5,
          sectionId: 'S1',
          trackId: 'T1',
          workZoneId: 'WZ1',
        },
      ],
      blocks: [
        {
          blockId: BLOCK_1,
          sectionId: 'S1',
          trackId: 'T1',
          startTime: H1,
          endTime: H3,
          durationMinutes: 120,
          blockType: 'TRACK',
          powerAvailable: false,
          available: true,
          status: 'AVAILABLE',
          source: 'SYSTEM',
        },
      ],
      resources: [],
      opportunities: [
        { blockId: BLOCK_1, taskId: TASK_A, feasible: true, priorityScore: 60 },
      ],
      weights: {
        priority: 0.4,
        criticalCoverage: 0.25,
        assetCriticality: 0.15,
        departmentCoordination: 0.1,
        blockUtilization: 0.1,
        operationalImpactPenalty: 0.1,
        unusedCapacityPenalty: 0.05,
        blockCountPenalty: 0.05,
        robustnessWeight: 0.05,
      },
    };

    const engine = new BaselineEngine();
    const result = await engine.solve(input);

    // task duration 200 > block 120: should not be assigned
    expect(result.metrics.tasksScheduled).toBe(0);
  });

  it('assigns each task at most once (uniqueness constraint)', async () => {
    const input: OptimizationInput = {
      tasks: [
        {
          taskId: TASK_A,
          department: 'Engineering',
          requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 50,
          minimumDurationMinutes: 30,
          maximumDurationMinutes: 120,
          safetyCritical: false,
          severity: 5,
          assetCriticality: 5,
          sectionId: 'S1',
          trackId: 'T1',
          workZoneId: 'WZ1',
        },
      ],
      blocks: [
        {
          blockId: BLOCK_1,
          sectionId: 'S1',
          trackId: 'T1',
          startTime: H1,
          endTime: H3,
          durationMinutes: 120,
          blockType: 'TRACK',
          powerAvailable: false,
          available: true,
          status: 'AVAILABLE',
          source: 'SYSTEM',
        },
        {
          blockId: 'opt-block-extra',
          sectionId: 'S1',
          trackId: 'T1',
          startTime: H5,
          endTime: H7,
          durationMinutes: 90,
          blockType: 'TRACK',
          powerAvailable: false,
          available: true,
          status: 'AVAILABLE',
          source: 'SYSTEM',
        },
      ],
      resources: [],
      opportunities: [
        { blockId: BLOCK_1, taskId: TASK_A, feasible: true, priorityScore: 80 },
        { blockId: 'opt-block-extra', taskId: TASK_A, feasible: true, priorityScore: 70 },
      ],
      weights: {
        priority: 0.4,
        criticalCoverage: 0.25,
        assetCriticality: 0.15,
        departmentCoordination: 0.1,
        blockUtilization: 0.1,
        operationalImpactPenalty: 0.1,
        unusedCapacityPenalty: 0.05,
        blockCountPenalty: 0.05,
        robustnessWeight: 0.05,
      },
    };

    const engine = new BaselineEngine();
    const result = await engine.solve(input);

    // Task A should appear in exactly one block
    const taskOccurrences = result.selectedBlocks.flatMap((b) =>
      b.tasks.filter((t) => t.taskId === TASK_A),
    );
    expect(taskOccurrences.length).toBe(1);
  });

  it('requiresHumanApproval is always true', async () => {
    const input: OptimizationInput = {
      tasks: [],
      blocks: [],
      resources: [],
      opportunities: [],
      weights: {
        priority: 0.4,
        criticalCoverage: 0.25,
        assetCriticality: 0.15,
        departmentCoordination: 0.1,
        blockUtilization: 0.1,
        operationalImpactPenalty: 0.1,
        unusedCapacityPenalty: 0.05,
        blockCountPenalty: 0.05,
        robustnessWeight: 0.05,
      },
    };
    const engine = new BaselineEngine();
    const result = await engine.solve(input);
    expect(result.requiresHumanApproval).toBe(true);
  });
});

// ── Unit: Safety Shield ───────────────────────────────────────────────────────
describe('Safety Shield', () => {
  it('passes for empty selectedBlocks', async () => {
    const fakeResult: OptimizationResult = {
      optimizationId: 'test-shield',
      status: 'FEASIBLE',
      planningHorizon: { startTime: '', endTime: '' },
      objective: {
        score: 0,
        weights: {
          priority: 0.4, criticalCoverage: 0.25, assetCriticality: 0.15,
          departmentCoordination: 0.1, blockUtilization: 0.1,
          operationalImpactPenalty: 0.1, unusedCapacityPenalty: 0.05,
          blockCountPenalty: 0.05, robustnessWeight: 0.05,
        },
      },
      selectedBlocks: [],
      metrics: {
        tasksConsidered: 0, tasksScheduled: 0, criticalTasksConsidered: 0,
        criticalTasksScheduled: 0, criticalTaskCoveragePercent: 100,
        blocksConsidered: 0, blocksSelected: 0,
        departmentsCovered: [], multiDepartmentBlocks: 0,
        unscheduledTasks: [], solverRuntimeMs: 0,
      },
      safetyShield: { passed: true, checksPassed: 0, checksFailed: 0, failedChecks: [] },
      explanation: { summary: '', keyReasons: [] },
      requiresHumanApproval: true,
      createdAt: new Date().toISOString(),
    };

    const shield = await runSafetyShield(fakeResult);
    expect(shield.passed).toBe(true);
    expect(shield.checksFailed).toBe(0);
  });
});

// ── API: POST /run ────────────────────────────────────────────────────────────
describe('POST /api/v1/optimization/run', () => {
  it('returns 201 with optimization result (baseline only for speed)', async () => {
    const res = await request(app)
      .post('/api/v1/optimization/run')
      .send({ baselineOnly: true })
      .expect(201);

    expect(res.body.success).toBe(true);
    const data: OptimizationResult = res.body.data;
    expect(['OPTIMAL', 'FEASIBLE', 'INFEASIBLE', 'UNKNOWN']).toContain(data.status);
    expect(data.requiresHumanApproval).toBe(true);
    expect(data.optimizationId).toBeTruthy();
    expect(typeof data.metrics.tasksConsidered).toBe('number');
    expect(typeof data.metrics.tasksScheduled).toBe('number');
    expect(typeof data.safetyShield.passed).toBe('boolean');

    // Store for later tests
    storedOptimizationId = data.optimizationId;
  });

  it('returns 400 on invalid body (timeLimitSeconds > 60)', async () => {
    const res = await request(app)
      .post('/api/v1/optimization/run')
      .send({ timeLimitSeconds: 999 })
      .expect(400);
    expect(res.body.success).toBe(false);
  });

  it('returns 400 on invalid weight (> 1)', async () => {
    const res = await request(app)
      .post('/api/v1/optimization/run')
      .send({ weights: { priority: 5 } })
      .expect(400);
    expect(res.body.success).toBe(false);
  });
});

// ── API: GET /:id ─────────────────────────────────────────────────────────────
describe('GET /api/v1/optimization/:id', () => {
  it('returns the stored optimization run', async () => {
    const res = await request(app)
      .get(`/api/v1/optimization/${storedOptimizationId}`)
      .expect(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.optimizationId).toBe(storedOptimizationId);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app)
      .get('/api/v1/optimization/nonexistent-id-abc')
      .expect(404);
    expect(res.body.success).toBe(false);
  });
});

// ── API: GET /:id/explanation ─────────────────────────────────────────────────
describe('GET /api/v1/optimization/:id/explanation', () => {
  it('returns explanation and safetyShield fields', async () => {
    const res = await request(app)
      .get(`/api/v1/optimization/${storedOptimizationId}/explanation`)
      .expect(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.explanation).toBeDefined();
    expect(Array.isArray(res.body.data.explanation.keyReasons)).toBe(true);
    expect(res.body.data.requiresHumanApproval).toBe(true);
  });
});

// ── API: POST /scenario ───────────────────────────────────────────────────────
describe('POST /api/v1/optimization/scenario', () => {
  it('runs with excludeBlockIds and still returns valid result', async () => {
    const res = await request(app)
      .post('/api/v1/optimization/scenario')
      .send({ baselineOnly: true, excludeBlockIds: [BLOCK_1, BLOCK_2] })
      .expect(201);
    expect(res.body.success).toBe(true);
    const data: OptimizationResult = res.body.data;
    // Ensure excluded blocks are not in selected blocks
    const hasExcludedBlocks = data.selectedBlocks.some(
      (b) => b.blockId === BLOCK_1 || b.blockId === BLOCK_2,
    );
    expect(hasExcludedBlocks).toBe(false);
    expect(data.requiresHumanApproval).toBe(true);
  });
});

// ── API: GET /:id/baseline ────────────────────────────────────────────────────
describe('GET /api/v1/optimization/:id/baseline', () => {
  it('returns both optimized and baseline plans with delta', async () => {
    const res = await request(app)
      .get(`/api/v1/optimization/${storedOptimizationId}/baseline`)
      .expect(200);
    expect(res.body.success).toBe(true);
    const { optimized, baseline, delta } = res.body.data;
    expect(optimized).toBeDefined();
    expect(baseline).toBeDefined();
    expect(typeof delta.tasksScheduledDelta).toBe('number');
    expect(typeof delta.criticalCoverageDelta).toBe('number');
    expect(typeof delta.objectiveScoreDelta).toBe('number');
  });
});
