import { MaintenanceTask } from '../models/MaintenanceTask.js';
import { Asset } from '../models/Asset.js';
import type { AiRiskFeatures, AiRiskPrediction } from './aiRisk.types.js';
import { invokeAiPrediction } from './aiRisk.client.js';
import { AiProtocolError } from './aiRisk.validator.js';

export class AiRiskService {
  /**
   * Build AI Risk features from MaintenanceTask and Asset
   */
  static buildFeatures(task: any, asset: any): AiRiskFeatures {
    const now = new Date();
    
    const dueDate = new Date(task.dueDate);
    const lastMaintDate = new Date(asset.lastMaintenanceDate);
    
    const daysUntilDue = Math.max(0, Math.floor((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    const daysSinceLastMaintenance = Math.max(0, Math.floor((now.getTime() - lastMaintDate.getTime()) / (1000 * 60 * 60 * 24))) || 0;
    
    const installDate = asset.installationDate ? new Date(asset.installationDate) : now;
    const assetAgeDays = Math.max(0, Math.floor((now.getTime() - installDate.getTime()) / (1000 * 60 * 60 * 24))) || 0;

    // Ensure all required numbers are present
    const overdueDays = task.overdueDays ?? 0;
    const severity = task.severity ?? 5;
    const assetCriticality = task.assetCriticality ?? 5;
    const conditionScore = asset.conditionScore ?? 50;

    return {
      taskId: task.taskId,
      severity,
      assetCriticality,
      conditionScore,
      safetyCritical: !!task.safetyCritical,
      overdueDays,
      assetAgeDays,
      daysSinceLastMaintenance,
      daysUntilDue,
      estimatedDurationMinutes: task.estimatedDurationMinutes || 60,
      previousMaintenanceCount: 0, // In a real system, we'd count history
      department: task.department,
      assetType: asset.assetType,
      taskType: task.taskType,
    };
  }

  /**
   * Predict risk for a single task by ID
   */
  static async predictTask(taskId: string): Promise<AiRiskPrediction> {
    const predictions = await this.predictBatch([taskId]);
    if (predictions.length === 0) {
      throw new AiProtocolError('AI_TASK_NOT_FOUND', `Failed to predict for task ${taskId}`);
    }
    return predictions[0];
  }

  /**
   * Predict risk for a batch of tasks by ID
   */
  static async predictBatch(taskIds: string[]): Promise<AiRiskPrediction[]> {
    if (taskIds.length === 0) return [];

    const tasks = await MaintenanceTask.find({ taskId: { $in: taskIds } }).lean().exec();
    if (tasks.length === 0) {
      throw new AiProtocolError('AI_TASK_NOT_FOUND', 'No valid tasks found');
    }

    const assetIds = [...new Set(tasks.map(t => t.assetId))];
    const assets = await Asset.find({ assetId: { $in: assetIds } }).lean().exec();
    const assetMap = new Map(assets.map(a => [a.assetId, a]));

    const features: AiRiskFeatures[] = [];
    for (const task of tasks) {
      const asset = assetMap.get(task.assetId);
      if (!asset) continue; // Skip tasks without assets
      features.push(this.buildFeatures(task, asset));
    }

    if (features.length === 0) {
      throw new AiProtocolError('AI_INVALID_INPUT', 'Tasks found but no corresponding assets found');
    }

    // Call Python script via Client
    const predictions = await invokeAiPrediction(features);
    return predictions;
  }
}
