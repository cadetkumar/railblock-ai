// src/optimization/engine.ts

import type { OptimizationInput, OptimizationResult } from './types';

/**
 * Abstraction over the solver backend.
 * Concrete implementations: CpSatOptimizationEngine, BaselineEngine.
 */
export interface OptimizationEngine {
  solve(input: OptimizationInput): Promise<OptimizationResult>;
}
