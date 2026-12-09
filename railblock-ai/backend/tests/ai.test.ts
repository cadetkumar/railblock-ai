import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import mongoose from 'mongoose';
import { MaintenanceTask } from '../src/models/MaintenanceTask.js';
import { Asset } from '../src/models/Asset.js';
import { BlockWindow } from '../src/models/BlockWindow.js';
import { OptimizationService } from '../src/services/optimization.service.js';
import { AiRiskService } from '../src/ai/aiRisk.service.js';

describe('Phase 4: AI Maintenance Risk Prediction Engine Integration', () => {
  beforeAll(async () => {
    // Connect to test database
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect('mongodb://127.0.0.1:27017/railblock_ai_test_ai');
    }
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  it('AI-enhanced priority should prioritize A over B', async () => {
    // Mock the AiRiskService to return specific scores
    vi.spyOn(AiRiskService, 'predictBatch').mockResolvedValue([
      {
        taskId: 'TASK-A',
        riskScore: 90,
        riskProbability: 0.9,
        riskLevel: 'CRITICAL',
        drivers: [],
        model: { name: 'test', version: '1' }
      },
      {
        taskId: 'TASK-B',
        riskScore: 20,
        riskProbability: 0.2,
        riskLevel: 'LOW',
        drivers: [],
        model: { name: 'test', version: '1' }
      },
      {
        taskId: 'TASK-C',
        riskScore: 95,
        riskProbability: 0.95,
        riskLevel: 'CRITICAL',
        drivers: [],
        model: { name: 'test', version: '1' }
      }
    ]);

    // Create Tasks
    await MaintenanceTask.deleteMany({});
    await Asset.deleteMany({});
    await BlockWindow.deleteMany({});

    await Asset.create({
      assetId: 'ASSET-1',
      sectionId: 'SEC-1',
      department: 'Engineering',
      assetType: 'Track Segment',
      assetName: 'Track 1',
      trackId: 'TRACK-1',
      chainage: 100,
      criticality: 8,
      conditionScore: 40,
      installationDate: new Date(),
      lastMaintenanceDate: new Date(),
      nextDueDate: new Date(),
      status: 'OPERATIONAL'
    });

    const baseTask = {
      assetId: 'ASSET-1',
      sectionId: 'SEC-1',
      department: 'Engineering',
      taskType: 'REPAIR',
      description: 'Fix',
      severity: 8,
      assetCriticality: 8,
      safetyCritical: true,
      dueDate: new Date(),
      overdueDays: 0,
      estimatedDurationMinutes: 60,
      minimumDurationMinutes: 60,
      maximumDurationMinutes: 240,
      requiredBlockType: 'TRACK',
      powerIsolationRequired: false,
      trackIsolationRequired: true,
      preferredStartTime: '10:00',
      preferredEndTime: '14:00',
      trackId: 'TRACK-1',
      chainageStart: 100,
      chainageEnd: 150,
      workZoneId: 'WZ-1',
      status: 'PENDING'
    };

    await MaintenanceTask.create([
      { ...baseTask, taskId: 'TASK-A' },
      { ...baseTask, taskId: 'TASK-B' },
      { ...baseTask, taskId: 'TASK-C', estimatedDurationMinutes: 300 } // very long duration
    ]);

    await BlockWindow.create({
      blockId: 'BLOCK-1',
      sectionId: 'SEC-1',
      trackId: 'TRACK-1',
      startTime: new Date('2026-10-01T10:00:00Z'),
      endTime: new Date('2026-10-01T13:00:00Z'),
      durationMinutes: 180, // enough for A or B, but not C
      blockType: 'TRACK',
      powerAvailable: true,
      available: true,
      status: 'AVAILABLE',
      source: 'SYSTEM'
    });

    const result = await OptimizationService.runOptimization({
      aiMode: true,
      maxTasks: 3,
      maxBlocks: 1
    });

    expect(result.status).toBe('OPTIMAL');
    const scheduledTasks = result.selectedBlocks.flatMap(b => b.tasks.map(t => t.taskId));
    expect(scheduledTasks).toContain('TASK-A');
    expect(scheduledTasks).not.toContain('TASK-C');

    // Verify AI service was called
    expect(AiRiskService.predictBatch).toHaveBeenCalled();
    vi.restoreAllMocks();
  });
});
