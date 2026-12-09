import { z } from 'zod';

export const aiRiskDriverSchema = z.object({
  feature: z.string(),
  impact: z.enum(['HIGH', 'MEDIUM', 'LOW']),
});

export const aiRiskPredictionSchema = z.object({
  taskId: z.string().optional(),
  riskScore: z.number().min(0).max(100),
  riskProbability: z.number().min(0).max(1),
  riskLevel: z.enum(['LOW', 'MODERATE', 'HIGH', 'VERY_HIGH', 'CRITICAL']),
  drivers: z.array(aiRiskDriverSchema),
  model: z.object({
    name: z.string(),
    version: z.string(),
  }),
});

export const aiRiskBatchResponseSchema = z.object({
  predictions: z.array(aiRiskPredictionSchema),
});

export class AiProtocolError extends Error {
  constructor(public code: string, message: string) {
    super(message);
    this.name = 'AiProtocolError';
  }
}
