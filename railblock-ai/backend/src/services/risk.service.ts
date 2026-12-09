import { MaintenanceTask, type IMaintenanceTaskDocument } from '../models/MaintenanceTask.js';
import { PRIORITY_WEIGHTS, PRIORITY_LEVELS, AI_PRIORITY_WEIGHTS } from '../constants/phase2.constants.js';
import type { PriorityResult, PriorityBreakdown, PriorityLevel } from '../types/priority.js';

export class PriorityEngine {
  /**
   * Compute the priority for a single maintenance task document.
   * If aiRiskScore is provided (0-100), AI_PRIORITY_WEIGHTS are used.
   */
  static compute(task: IMaintenanceTaskDocument, aiRiskScore?: number): PriorityResult {
    const safetyFactor = task.safetyCritical ? 1 : 0;
    const severityFactor = task.severity / 10;
    const assetCriticalityFactor = task.assetCriticality / 10;
    
    const overdueDays = Math.max(0, task.overdueDays ?? 0);
    const urgencyFactor = Math.min(overdueDays / 30, 1);
    const overdueFactor = urgencyFactor;

    let weightedSum = 0;
    const isAiMode = typeof aiRiskScore === 'number';

    if (isAiMode) {
      const aiRiskFactor = (aiRiskScore as number) / 100;
      weightedSum =
        AI_PRIORITY_WEIGHTS.aiRisk * aiRiskFactor +
        AI_PRIORITY_WEIGHTS.safety * safetyFactor +
        AI_PRIORITY_WEIGHTS.severity * severityFactor +
        AI_PRIORITY_WEIGHTS.urgency * urgencyFactor +
        AI_PRIORITY_WEIGHTS.assetCriticality * assetCriticalityFactor +
        AI_PRIORITY_WEIGHTS.overdue * overdueFactor;
    } else {
      weightedSum =
        PRIORITY_WEIGHTS.safety * safetyFactor +
        PRIORITY_WEIGHTS.severity * severityFactor +
        PRIORITY_WEIGHTS.urgency * urgencyFactor +
        PRIORITY_WEIGHTS.assetCriticality * assetCriticalityFactor +
        PRIORITY_WEIGHTS.overdue * overdueFactor;
    }

    const priorityScore = Math.round(weightedSum * 100);

    let priorityLevel: PriorityLevel = 'LOW';
    if (priorityScore >= PRIORITY_LEVELS.CRITICAL) priorityLevel = 'CRITICAL';
    else if (priorityScore >= PRIORITY_LEVELS.HIGH) priorityLevel = 'HIGH';
    else if (priorityScore >= PRIORITY_LEVELS.MEDIUM) priorityLevel = 'MEDIUM';

    const breakdown: PriorityBreakdown = {
      safety: safetyFactor,
      severity: severityFactor,
      urgency: urgencyFactor,
      assetCriticality: assetCriticalityFactor,
      overdue: overdueFactor,
      ...(isAiMode ? { aiRisk: (aiRiskScore as number) / 100 } : {}),
    };

    return {
      taskId: task.taskId,
      priorityScore,
      priorityLevel,
      breakdown,
    };
  }

  /**
   * Compute priorities for a list of tasks.
   */
  static async computeMany(taskIds: string[], aiScores?: Record<string, number>): Promise<PriorityResult[]> {
    const tasks = await MaintenanceTask.find({ taskId: { $in: taskIds } }).exec();
    return tasks.map(t => PriorityEngine.compute(t, aiScores?.[t.taskId]));
  }

  /**
   * Compute priorities for all eligible tasks (filtered by status).
   */
  static async computeAll(aiScores?: Record<string, number>): Promise<PriorityResult[]> {
    const tasks = await MaintenanceTask.find({ status: { $in: ['PENDING', 'DEFERRED'] } }).exec();
    return tasks.map(t => PriorityEngine.compute(t, aiScores?.[t.taskId]));
  }
}
