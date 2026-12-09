// src/validators/optimization.validator.ts

import { z } from 'zod';

/**
 * Zod schemas for Phase 3 optimization endpoints.
 */

export const weightsSchema = z
  .object({
    priority: z.number().min(0).max(1).optional(),
    criticalCoverage: z.number().min(0).max(1).optional(),
    assetCriticality: z.number().min(0).max(1).optional(),
    departmentCoordination: z.number().min(0).max(1).optional(),
    blockUtilization: z.number().min(0).max(1).optional(),
    operationalImpactPenalty: z.number().min(0).max(1).optional(),
    unusedCapacityPenalty: z.number().min(0).max(1).optional(),
    blockCountPenalty: z.number().min(0).max(1).optional(),
    robustnessWeight: z.number().min(0).max(1).optional(),
  })
  .optional();

export const optimizationRunRequestSchema = z.object({
  weights: weightsSchema,
  startTime: z.string().datetime({ offset: true }).optional(),
  endTime: z.string().datetime({ offset: true }).optional(),
  maxTasks: z.number().int().min(1).max(500).optional(),
  maxBlocks: z.number().int().min(1).max(200).optional(),
  timeLimitSeconds: z.number().min(1).max(60).optional(),
  excludeTaskIds: z.array(z.string()).optional(),
  excludeBlockIds: z.array(z.string()).optional(),
  baselineOnly: z.boolean().optional(),
  aiMode: z.boolean().optional(),
});

export const scenarioRequestSchema = optimizationRunRequestSchema.extend({
  // scenario-specific overrides inherit all run fields
  scenarioName: z.string().max(100).optional(),
});

export const optimizationIdParamSchema = z.object({
  id: z.string().min(1, 'optimizationId is required'),
});
