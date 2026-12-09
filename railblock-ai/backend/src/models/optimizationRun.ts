// src/models/optimizationRun.ts

/**
 * RailBlock AI — Phase 3
 * OptimizationRun Mongoose model.
 * Persists the full result of each optimization run.
 */

import { Schema, model, Document } from 'mongoose';
import type { OptimizationResult, SolverStatus } from '../optimization/types';

export interface IOptimizationRunDocument extends Document, OptimizationResult {}

const selectedBlockSchema = new Schema(
  {
    blockId: String,
    sectionId: String,
    trackId: String,
    startTime: String,
    endTime: String,
    durationMinutes: Number,
    tasks: [
      {
        taskId: String,
        department: String,
        priorityScore: Number,
        safetyCritical: Boolean,
      },
    ],
    totalTaskDurationMinutes: Number,
    bufferMinutes: Number,
    utilizationPercent: Number,
  },
  { _id: false },
);

const optimizationRunSchema = new Schema<IOptimizationRunDocument>(
  {
    optimizationId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['OPTIMAL', 'FEASIBLE', 'INFEASIBLE', 'UNKNOWN'],
      required: true,
    },
    planningHorizon: {
      startTime: String,
      endTime: String,
    },
    objective: {
      score: Number,
      weights: Schema.Types.Mixed,
    },
    selectedBlocks: [selectedBlockSchema],
    metrics: {
      tasksConsidered: Number,
      tasksScheduled: Number,
      criticalTasksConsidered: Number,
      criticalTasksScheduled: Number,
      criticalTaskCoveragePercent: Number,
      blocksConsidered: Number,
      blocksSelected: Number,
      departmentsCovered: [String],
      multiDepartmentBlocks: Number,
      unscheduledTasks: [{ taskId: String, reason: String }],
      solverRuntimeMs: Number,
    },
    safetyShield: {
      passed: Boolean,
      checksPassed: Number,
      checksFailed: Number,
      failedChecks: [String],
    },
    explanation: {
      summary: String,
      keyReasons: [String],
    },
    solver: {
      type: {
        backend: String,
        status: String,
        runtimeMs: Number,
        objectiveValue: Number,
        bestBound: Number,
        variables: Number,
        constraints: Number,
      },
      required: false,
    },
    requiresHumanApproval: { type: Boolean, default: true },
    createdAt: { type: String },
  },
  { timestamps: true, collection: 'optimizationRuns' },
);

optimizationRunSchema.index({ status: 1 });
optimizationRunSchema.index({ createdAt: -1 });

export const OptimizationRun = model<IOptimizationRunDocument>(
  'OptimizationRun',
  optimizationRunSchema,
);
