// src/optimization/solver/solver.types.ts

/**
 * Stable JSON contract between TypeScript and the Python CP-SAT solver.
 *
 * TypeScript builds SolverInput, sends via stdin.
 * Python returns SolverOutput via stdout.
 *
 * IMPORTANT: This contract is intentionally simple and solver-agnostic.
 * Domain business logic (feasibility, explanations, metrics) lives in TypeScript.
 * The Python solver ONLY performs mathematical optimization.
 */

// ── Solver Input ──────────────────────────────────────────────────────────────

export interface SolverTask {
  taskId: string;
  duration: number;          // estimatedDurationMinutes
  priorityScore: number;     // 0–100 from Phase 2 PriorityEngine
  safetyCritical: boolean;
  assetCriticality: number;  // 1–10
}

export interface SolverBlock {
  blockId: string;
  duration: number;          // durationMinutes
  sectionId: string;
  trackId: string;
  startTime: string;         // ISO string
  endTime: string;           // ISO string
}

export interface SolverFeasiblePair {
  taskId: string;
  blockId: string;
  resourceIds: string[];     // resource IDs required by this task
}

export interface SolverResourceCapacity {
  resourceId: string;
  capacity: number;          // max concurrent uses per block window
}

export interface SolverWeights {
  priority: number;
  criticalCoverage: number;
  assetCriticality: number;
  blockCountPenalty: number;
  unusedCapacityPenalty: number;
}

export interface SolverInput {
  tasks: SolverTask[];
  blocks: SolverBlock[];
  feasiblePairs: SolverFeasiblePair[];
  conflictingBlocks: [string, string][];   // pairs that cannot both be selected
  resourceCapacities: SolverResourceCapacity[];
  weights: SolverWeights;
  timeLimitSeconds: number;
}

// ── Solver Output ─────────────────────────────────────────────────────────────

export type SolverStatusString = 'OPTIMAL' | 'FEASIBLE' | 'INFEASIBLE' | 'MODEL_INVALID' | 'UNKNOWN';

export interface SolverOutput {
  status: SolverStatusString;
  runtimeMs: number;
  selectedAssignments: Array<{ taskId: string; blockId: string }>;
  selectedBlockIds: string[];
  solverStats?: {
    variables: number;
    constraints: number;
  };
  objectiveValue?: number;    // present only for OPTIMAL / FEASIBLE
  bestBound?: number;         // present only for OPTIMAL / FEASIBLE
  error?: string;             // present only on solver-level error
}

// ── Solver Metadata (added to OptimizationResult) ────────────────────────────

export interface SolverMetadata {
  backend: 'OR_TOOLS_CP_SAT' | 'NATIVE_FALLBACK' | 'BASELINE';
  status: SolverStatusString | 'TIMEOUT' | 'ERROR';
  runtimeMs: number;
  objectiveValue?: number;
  bestBound?: number;
  variables?: number;
  constraints?: number;
}
