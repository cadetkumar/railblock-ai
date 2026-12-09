export interface PriorityBreakdown {
  safety: number;
  severity: number;
  urgency: number;
  assetCriticality: number;
  overdue: number;
  aiRisk?: number;
}

export type PriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface PriorityResult {
  taskId: string;
  priorityScore: number; // 0‑100
  priorityLevel: PriorityLevel;
  breakdown: PriorityBreakdown;
}

export interface FeasibilityCheckResult {
  pass: boolean;
  reason?: string;
}

export interface FeasibilityResult {
  feasible: boolean;
  checks: {
    section: 'PASS' | 'FAIL';
    track: 'PASS' | 'FAIL';
    workZone: 'PASS' | 'FAIL';
    blockType: 'PASS' | 'FAIL';
    duration: 'PASS' | 'FAIL';
    trainConflict: 'PASS' | 'FAIL';
    powerIsolation: 'PASS' | 'FAIL';
    trackIsolation: 'PASS' | 'FAIL';
    resources: 'PASS' | 'FAIL';
    timeWindow: 'PASS' | 'FAIL';
  };
  reasons: string[]; // aggregation of failures
  totalTaskDuration?: number;
  utilizationPercent?: number;
}

export interface RecommendationTaskInfo {
  taskId: string;
  department: string;
  priorityScore: number;
}

export interface Recommendation {
  recommendationId: string;
  blockId: string;
  sectionId: string;
  startTime: string; // ISO
  endTime: string;   // ISO
  durationMinutes: number;
  tasks: RecommendationTaskInfo[];
  departments: string[];
  totalTaskDurationMinutes: number;
  remainingBufferMinutes: number;
  utilizationPercent: number;
  opportunityScore: number;
  feasibility: {
    feasible: boolean;
    checks: FeasibilityResult['checks'];
  };
  explanation: {
    summary: string;
    reasons: string[];
  };
}
export interface OpportunityResult {
  blockId: string;
  feasibleTaskCount: number;
  totalTasksConsidered: number;
  opportunityScore: number; // 0-100
  tasks?: FeasibilityResult[];
}
