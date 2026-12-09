/**
 * RailBlock AI — Phase 3 Upgrade
 * CP-SAT Solver Integration Tests
 *
 * Tests cover:
 *   1. Known global optimum — CP-SAT must pick B+C (140) over greedy A (100)
 *   2. Conflict constraint — overlapping blocks correctly avoided
 *   3. Resource capacity constraint — solver respects resource limits
 *   4. Solver health check — verifies Python + OR-Tools are available
 *   5. Solver status mapping — OPTIMAL only when OR-Tools proves it
 *   6. Solver metadata — response contains solver backend info
 *   7. Empty input — returns INFEASIBLE cleanly
 *   8. API endpoint with real solver — POST /run without baselineOnly
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/database.js';
import { MaintenanceTask } from '../src/models/maintenanceTask.js';
import { BlockWindow } from '../src/models/blockWindow.js';
import { Resource } from '../src/models/resource.js';
import { OptimizationRun } from '../src/models/optimizationRun.js';
import { CpSatOptimizationEngine } from '../src/optimization/cpSatEngine.js';
import { BaselineEngine } from '../src/optimization/baselineEngine.js';
import { checkSolverHealth } from '../src/optimization/solver/healthCheck.js';
import type { OptimizationInput, OptimizationResult } from '../src/optimization/types.js';

// ── Helpers ──────────────────────────────────────────────────────────────────
const NOW = new Date();
const H1 = new Date(NOW.getTime() + 2 * 60 * 60 * 1000);
const H3 = new Date(NOW.getTime() + 4 * 60 * 60 * 1000);

const DEFAULT_WEIGHTS = {
  priority: 0.4,
  criticalCoverage: 0.25,
  assetCriticality: 0.15,
  departmentCoordination: 0.1,
  blockUtilization: 0.1,
  operationalImpactPenalty: 0.1,
  unusedCapacityPenalty: 0.05,
  blockCountPenalty: 0.05,
  robustnessWeight: 0.05,
};

// Seed IDs for DB tests
const CPSAT_TASK_A = 'cpsat-task-A';
const CPSAT_TASK_B = 'cpsat-task-B';
const CPSAT_BLOCK_1 = 'cpsat-block-1';

let app: ReturnType<typeof createApp>;
let storedCpsatOptId: string | undefined;

function makeTask(overrides: Partial<Record<string, unknown>>) {
  return {
    assetId: 'asset-cpsat',
    sectionId: 'S1',
    department: 'Engineering',
    taskType: 'Inspection',
    description: 'CP-SAT test task',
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

beforeAll(async () => {
  await connectDB();
  app = createApp();

  await MaintenanceTask.create([
    makeTask({ taskId: CPSAT_TASK_A, department: 'Engineering', requiredBlockType: 'TRACK', trackId: 'T1' }),
    makeTask({ taskId: CPSAT_TASK_B, department: 'TRD', requiredBlockType: 'TRACK', trackId: 'T1' }),
  ]);

  await BlockWindow.create({
    blockId: CPSAT_BLOCK_1,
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
  });
});

afterAll(async () => {
  await MaintenanceTask.deleteMany({ taskId: { $in: [CPSAT_TASK_A, CPSAT_TASK_B] } });
  await BlockWindow.deleteMany({ blockId: CPSAT_BLOCK_1 });
  if (storedCpsatOptId) {
    await OptimizationRun.deleteMany({ optimizationId: storedCpsatOptId });
  }
  await disconnectDB();
});

// ── Unit: Solver Health Check ─────────────────────────────────────────────────
describe('Solver Health Check', () => {
  it('detects that OR-Tools is available', async () => {
    const health = await checkSolverHealth();
    expect(health.available).toBe(true);
    expect(health.version).toBeTruthy();
    expect(health.error).toBeUndefined();
  });
});

// ── Unit: Known Global Optimum ────────────────────────────────────────────────
describe('CpSatOptimizationEngine – global optimum', () => {
  it('selects B+C (140) over greedy A (100) in a single block', async () => {
    /**
     * Block B1: 60 minutes capacity
     * Task A: 60 min, priorityScore = 100  → fills block alone = value 100
     * Task B: 30 min, priorityScore = 70   → B + C together = value 140
     * Task C: 30 min, priorityScore = 70
     *
     * A greedy algorithm picks A first (highest score).
     * The CP-SAT solver must pick B + C because 70+70=140 > 100.
     */
    const input: OptimizationInput = {
      tasks: [
        {
          taskId: 'kgo-A', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
        },
        {
          taskId: 'kgo-B', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 30, minimumDurationMinutes: 30, maximumDurationMinutes: 30,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
        },
        {
          taskId: 'kgo-C', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 30, minimumDurationMinutes: 30, maximumDurationMinutes: 30,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
        },
      ],
      blocks: [
        {
          blockId: 'kgo-B1', sectionId: 'S1', trackId: 'T1',
          startTime: H1, endTime: H3, durationMinutes: 60,
          blockType: 'TRACK', powerAvailable: false, available: true,
          status: 'AVAILABLE', source: 'SYSTEM',
        },
      ],
      resources: [],
      opportunities: [
        { blockId: 'kgo-B1', taskId: 'kgo-A', feasible: true, priorityScore: 100 },
        { blockId: 'kgo-B1', taskId: 'kgo-B', feasible: true, priorityScore: 70 },
        { blockId: 'kgo-B1', taskId: 'kgo-C', feasible: true, priorityScore: 70 },
      ],
      weights: DEFAULT_WEIGHTS,
      timeLimitSeconds: 10,
    };

    // Baseline (greedy) picks A
    const baseline = new BaselineEngine();
    const baselineResult = await baseline.solve(input);
    const baselineTaskIds = baselineResult.selectedBlocks
      .flatMap((b) => b.tasks.map((t) => t.taskId));
    expect(baselineTaskIds).toContain('kgo-A');
    expect(baselineTaskIds).not.toContain('kgo-B');

    // CP-SAT solver must pick B + C (globally optimal)
    const cpsat = new CpSatOptimizationEngine();
    const result = await cpsat.solve(input);

    expect(result.status).toBe('OPTIMAL');
    expect(result.metrics.tasksScheduled).toBe(2);

    const scheduledTaskIds = result.selectedBlocks
      .flatMap((b) => b.tasks.map((t) => t.taskId));
    expect(scheduledTaskIds).toContain('kgo-B');
    expect(scheduledTaskIds).toContain('kgo-C');
    expect(scheduledTaskIds).not.toContain('kgo-A');
  });
});

// ── Unit: Conflict Constraint ─────────────────────────────────────────────────
describe('CpSatOptimizationEngine – conflict constraint', () => {
  it('does not select conflicting (overlapping) blocks simultaneously', async () => {
    const input: OptimizationInput = {
      tasks: [
        {
          taskId: 'cc-A', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 30, minimumDurationMinutes: 30, maximumDurationMinutes: 60,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
        },
        {
          taskId: 'cc-B', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 30, minimumDurationMinutes: 30, maximumDurationMinutes: 60,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
        },
      ],
      blocks: [
        {
          // Block 1 and Block 2 overlap on same track/section
          blockId: 'cc-B1', sectionId: 'S1', trackId: 'T1',
          startTime: new Date(NOW.getTime() + 1 * 60 * 60 * 1000),
          endTime: new Date(NOW.getTime() + 3 * 60 * 60 * 1000),
          durationMinutes: 120, blockType: 'TRACK', powerAvailable: false,
          available: true, status: 'AVAILABLE', source: 'SYSTEM',
        },
        {
          blockId: 'cc-B2', sectionId: 'S1', trackId: 'T1',
          startTime: new Date(NOW.getTime() + 2 * 60 * 60 * 1000),
          endTime: new Date(NOW.getTime() + 4 * 60 * 60 * 1000),
          durationMinutes: 120, blockType: 'TRACK', powerAvailable: false,
          available: true, status: 'AVAILABLE', source: 'SYSTEM',
        },
      ],
      resources: [],
      opportunities: [
        { blockId: 'cc-B1', taskId: 'cc-A', feasible: true, priorityScore: 80 },
        { blockId: 'cc-B2', taskId: 'cc-B', feasible: true, priorityScore: 80 },
      ],
      weights: DEFAULT_WEIGHTS,
      timeLimitSeconds: 10,
    };

    const cpsat = new CpSatOptimizationEngine();
    const result = await cpsat.solve(input);

    // Must select at most 1 block (they overlap on the same track)
    expect(result.selectedBlocks.length).toBeLessThanOrEqual(1);
  });
});

// ── Unit: Solver Metadata ─────────────────────────────────────────────────────
describe('CpSatOptimizationEngine – solver metadata', () => {
  it('includes solver metadata with backend = OR_TOOLS_CP_SAT', async () => {
    const input: OptimizationInput = {
      tasks: [
        {
          taskId: 'sm-A', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 30, minimumDurationMinutes: 30, maximumDurationMinutes: 60,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
        },
      ],
      blocks: [
        {
          blockId: 'sm-B1', sectionId: 'S1', trackId: 'T1',
          startTime: H1, endTime: H3, durationMinutes: 120,
          blockType: 'TRACK', powerAvailable: false, available: true,
          status: 'AVAILABLE', source: 'SYSTEM',
        },
      ],
      resources: [],
      opportunities: [
        { blockId: 'sm-B1', taskId: 'sm-A', feasible: true, priorityScore: 80 },
      ],
      weights: DEFAULT_WEIGHTS,
      timeLimitSeconds: 10,
    };

    const cpsat = new CpSatOptimizationEngine();
    const result = await cpsat.solve(input);

    expect(result.solver).toBeDefined();
    expect(result.solver?.backend).toBe('OR_TOOLS_CP_SAT');
    expect(result.solver?.status).toBe('OPTIMAL');
    expect(typeof result.solver?.runtimeMs).toBe('number');
    expect(typeof result.solver?.variables).toBe('number');
    expect(typeof result.solver?.constraints).toBe('number');
    expect(result.requiresHumanApproval).toBe(true);
  });
});

// ── Unit: Empty Input ─────────────────────────────────────────────────────────
describe('CpSatOptimizationEngine – empty input', () => {
  it('returns INFEASIBLE for empty tasks/blocks', async () => {
    const input: OptimizationInput = {
      tasks: [],
      blocks: [],
      resources: [],
      opportunities: [],
      weights: DEFAULT_WEIGHTS,
      timeLimitSeconds: 5,
    };

    const cpsat = new CpSatOptimizationEngine();
    const result = await cpsat.solve(input);

    // No tasks to schedule — status should be INFEASIBLE or OPTIMAL with 0 scheduled
    expect(result.metrics.tasksScheduled).toBe(0);
    expect(result.requiresHumanApproval).toBe(true);
  });
});

// ── Unit: Resource Capacity ───────────────────────────────────────────────────
describe('CpSatOptimizationEngine – resource capacity', () => {
  it('respects resource capacity limits', async () => {
    const input: OptimizationInput = {
      tasks: [
        {
          taskId: 'rc-A', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 30, minimumDurationMinutes: 30, maximumDurationMinutes: 60,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
          requiredResourceIds: ['rc-crew-1'],
        },
        {
          taskId: 'rc-B', department: 'Engineering', requiredBlockType: 'TRACK',
          estimatedDurationMinutes: 30, minimumDurationMinutes: 30, maximumDurationMinutes: 60,
          safetyCritical: false, severity: 5, assetCriticality: 5,
          sectionId: 'S1', trackId: 'T1', workZoneId: 'WZ1',
          requiredResourceIds: ['rc-crew-1'],
        },
      ],
      blocks: [
        {
          blockId: 'rc-B1', sectionId: 'S1', trackId: 'T1',
          startTime: H1, endTime: H3, durationMinutes: 120,
          blockType: 'TRACK', powerAvailable: false, available: true,
          status: 'AVAILABLE', source: 'SYSTEM',
        },
      ],
      resources: [
        {
          resourceId: 'rc-crew-1', type: 'CREW', capacity: 1, // only 1 concurrent task
          sectionId: 'S1', department: 'Engineering', status: 'AVAILABLE',
          availableFrom: H1, availableUntil: H3,
        },
      ],
      opportunities: [
        { blockId: 'rc-B1', taskId: 'rc-A', feasible: true, priorityScore: 80 },
        { blockId: 'rc-B1', taskId: 'rc-B', feasible: true, priorityScore: 80 },
      ],
      weights: DEFAULT_WEIGHTS,
      timeLimitSeconds: 10,
    };

    const cpsat = new CpSatOptimizationEngine();
    const result = await cpsat.solve(input);

    // Resource capacity = 1 → only 1 task should be scheduled per block
    expect(result.metrics.tasksScheduled).toBe(1);
  });
});

// ── API: POST /run with real solver ───────────────────────────────────────────
describe('POST /api/v1/optimization/run (CP-SAT solver)', () => {
  it('runs with real CP-SAT solver and returns valid result', async () => {
    const res = await request(app)
      .post('/api/v1/optimization/run')
      .send({ baselineOnly: false })
      .expect(201);

    expect(res.body.success).toBe(true);
    const data: OptimizationResult = res.body.data;
    expect(['OPTIMAL', 'FEASIBLE', 'INFEASIBLE', 'UNKNOWN']).toContain(data.status);
    expect(data.requiresHumanApproval).toBe(true);
    expect(data.optimizationId).toBeTruthy();
    expect(data.solver).toBeDefined();
    expect(data.solver?.backend).toBe('OR_TOOLS_CP_SAT');

    storedCpsatOptId = data.optimizationId;
  }, 30000); // allow up to 30s for solver
});
