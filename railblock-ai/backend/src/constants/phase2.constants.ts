export const PRIORITY_WEIGHTS = {
  safety: 0.30,
  severity: 0.25,
  urgency: 0.20,
  assetCriticality: 0.15,
  overdue: 0.10,
};

// AI Enhanced Prototype Weights (Step 13)
export const AI_PRIORITY_WEIGHTS = {
  aiRisk: 0.25,
  severity: 0.25,
  assetCriticality: 0.20,
  safety: 0.15,
  urgency: 0.10,
  overdue: 0.05,
};

export const PRIORITY_LEVELS = {
  CRITICAL: 85,
  HIGH: 70,
  MEDIUM: 50,
  LOW: 0,
};

export const OPPORTUNITY_WEIGHTS = {
  avgPriority: 0.40,
  criticalCoverage: 0.20,
  deptCoordination: 0.20,
  blockUtilization: 0.10,
  scheduleFit: 0.10,
};

export const DEPT_COORDINATION_VALUES = {
  1: 20,
  2: 50,
  3: 80,
};

export const ELIGIBLE_TASK_STATUSES = ['PENDING', 'DEFERRED'];
export const ELIGIBLE_BLOCK_STATUSES = ['AVAILABLE'];
export const TIMEZONE = 'Asia/Kolkata';
export const MAX_TASKS_PER_GROUP = 3; // default, overridable via API
