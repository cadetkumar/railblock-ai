export interface AiRiskDriver {
  feature: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
}

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH' | 'CRITICAL';

export interface AiRiskPrediction {
  taskId?: string;
  riskScore: number;
  riskProbability: number;
  riskLevel: RiskLevel;
  drivers: AiRiskDriver[];
  model: {
    name: string;
    version: string;
  };
}

export interface AiRiskFeatures {
  taskId?: string;
  severity: number;
  assetCriticality: number;
  conditionScore: number;
  safetyCritical: boolean;
  overdueDays: number;
  assetAgeDays: number;
  daysSinceLastMaintenance: number;
  daysUntilDue: number;
  estimatedDurationMinutes: number;
  previousMaintenanceCount: number;
  department: string;
  assetType: string;
  taskType: string;
}

export interface AiRiskBatchPredictionResponse {
  predictions: AiRiskPrediction[];
}

export interface AiRiskErrorResponse {
  error: string;
}
