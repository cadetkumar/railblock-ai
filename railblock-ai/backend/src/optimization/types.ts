// src/optimization/types.ts

/**
 * Types used by Phase 3 Optimization Engine.
 * These are plain interfaces – they do NOT map to Mongoose models.
 */

export interface OptimizationTask {
  taskId: string;
  department: string;
  requiredBlockType: string;
  estimatedDurationMinutes: number;
  minimumDurationMinutes: number;
  maximumDurationMinutes: number;
  safetyCritical: boolean;
  severity: number;
  assetCriticality: number;
  sectionId: string;
  trackId: string;
  workZoneId: string;
  preferredStartTime?: string; // HH:mm
  preferredEndTime?: string;   // HH:mm
  requiredResourceIds?: string[];
  powerIsolationRequired?: boolean;
  trackIsolationRequired?: boolean;
}

export interface OptimizationBlock {
  blockId: string;
  sectionId: string;
  trackId: string;
  startTime: Date;
  endTime: Date;
  durationMinutes: number;
  blockType: string;
  powerAvailable: boolean;
  available: boolean;
  status: string;
  source: string;
}

export interface OptimizationResource {
  resourceId: string;
  type: string;
  capacity: number; // max concurrent usage per overlapping time window
  sectionId: string;
  department?: string;
  status: string;
  availableFrom: Date;
  availableUntil: Date;
}

export interface OptimizationOpportunity {
  blockId: string;
  taskId: string;
  feasible: boolean;
  priorityScore: number; // 0-100 from Phase 2 PriorityEngine
}

export interface OptimizationWeights {
  priority: number;
  criticalCoverage: number;
  assetCriticality: number;
  departmentCoordination: number;
  blockUtilization: number;
  operationalImpactPenalty: number;
  unusedCapacityPenalty: number;
  blockCountPenalty: number;
  robustnessWeight: number;
}

export interface OptimizationInput {
  tasks: OptimizationTask[];
  blocks: OptimizationBlock[];
  resources: OptimizationResource[];
  opportunities: OptimizationOpportunity[];
  weights: OptimizationWeights;
  timeLimitSeconds?: number;
  maxTasks?: number;
  maxBlocks?: number;
  // Scenario overrides: exclude specific task/block pairs
  excludeTaskIds?: string[];
  excludeBlockIds?: string[];
}

export type SolverStatus = 'OPTIMAL' | 'FEASIBLE' | 'INFEASIBLE' | 'UNKNOWN';

export interface SelectedBlockDetail {
  blockId: string;
  sectionId: string;
  trackId: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  tasks: Array<{
    taskId: string;
    department: string;
    priorityScore: number;
    safetyCritical: boolean;
  }>;
  totalTaskDurationMinutes: number;
  bufferMinutes: number;
  utilizationPercent: number;
}

export interface OptimizationResult {
  optimizationId: string;
  status: SolverStatus;
  planningHorizon: {
    startTime: string;
    endTime: string;
  };
  objective: {
    score: number;
    weights: OptimizationWeights;
  };
  selectedBlocks: SelectedBlockDetail[];
  metrics: {
    tasksConsidered: number;
    tasksScheduled: number;
    criticalTasksConsidered: number;
    criticalTasksScheduled: number;
    criticalTaskCoveragePercent: number;
    blocksConsidered: number;
    blocksSelected: number;
    departmentsCovered: string[];
    multiDepartmentBlocks: number;
    unscheduledTasks: Array<{ taskId: string; reason: string }>;
    solverRuntimeMs: number;
  };
  safetyShield: {
    passed: boolean;
    checksPassed: number;
    checksFailed: number;
    failedChecks: string[];
  };
  explanation: {
    summary: string;
    keyReasons: string[];
  };
  solver?: {
    backend: 'OR_TOOLS_CP_SAT' | 'NATIVE_FALLBACK' | 'BASELINE';
    status: string;
    runtimeMs: number;
    objectiveValue?: number;
    bestBound?: number;
    variables?: number;
    constraints?: number;
  };
  requiresHumanApproval: boolean;
  createdAt: string;
}
