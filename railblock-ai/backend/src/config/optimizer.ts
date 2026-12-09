// src/config/optimizer.ts

import dotenv from 'dotenv';
dotenv.config();

/**
 * Phase 3 optimizer configuration.
 * All values overridable via environment variables.
 */
export const optimizerConfig = {
  timeLimitSeconds: Number(process.env.OPTIMIZER_TIME_LIMIT_SECONDS) || 10,
  maxTasks: Number(process.env.OPTIMIZER_MAX_TASKS) || 500,
  maxBlocks: Number(process.env.OPTIMIZER_MAX_BLOCKS) || 200,
  weights: {
    priority: 0.40,
    criticalCoverage: 0.25,
    assetCriticality: 0.15,
    departmentCoordination: 0.10,
    blockUtilization: 0.10,
    operationalImpactPenalty: 0.10,
    unusedCapacityPenalty: 0.05,
    blockCountPenalty: 0.05,
    robustnessWeight: 0.05, // user-specified
  },
};
