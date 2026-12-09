import { MaintenanceTask, type IMaintenanceTaskDocument } from '../models/MaintenanceTask.js';
import { BlockWindow, type IBlockWindowDocument } from '../models/BlockWindow.js';
import { Train, type ITrainDocument } from '../models/Train.js';
import { Resource, type IResourceDocument } from '../models/Resource.js';
import { ELIGIBLE_BLOCK_STATUSES, ELIGIBLE_TASK_STATUSES } from '../constants/phase2.constants.js';
import type { FeasibilityResult } from '../types/priority.js';

/**
 * Simple deterministic feasibility checks for Phase 2.
 *
 * The checks follow the specification in the implementation plan:
 *   - Section match
 *   - Track match
 *   - Work‑zone compatibility (permissive – always PASS)
 *   - Block type matches task requirement
 *   - Block duration fits within task's min/max duration
 *   - No train conflict during the block window
 *   - Power isolation requirement satisfied
 *   - Track isolation requirement satisfied (simulated as PASS)
 *   - Required resources available (simulated as PASS)
 *   - Preferred time window compatible (simulated as PASS)
 *
 * Each check returns 'PASS' or 'FAIL' and an optional reason.
 */
export class FeasibilityService {
  /** Helper to format a PASS/FAIL result */
  private static passFail(pass: boolean, reason?: string): 'PASS' | 'FAIL' {
    return pass ? 'PASS' : 'FAIL';
  }

  /** Section compatibility */
  private static checkSection(task: IMaintenanceTaskDocument, block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    return this.passFail(task.sectionId === block.sectionId);
  }

  /** Track compatibility */
  private static checkTrack(task: IMaintenanceTaskDocument, block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    return this.passFail(task.trackId === block.trackId);
  }

  /** Work‑zone compatibility – permissive */
  private static checkWorkZone(_task: IMaintenanceTaskDocument, _block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    return 'PASS';
  }

  /** Block‑type compatibility */
  private static checkBlockType(task: IMaintenanceTaskDocument, block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    return this.passFail(task.requiredBlockType === block.blockType);
  }

  /** Duration compatibility */
  private static checkDuration(task: IMaintenanceTaskDocument, block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    const within =
      block.durationMinutes >= task.minimumDurationMinutes &&
      block.durationMinutes <= task.maximumDurationMinutes;
    return this.passFail(within);
  }

  /** Train conflict – fails if any train occupies the track during block */
  private static async checkTrainConflict(block: IBlockWindowDocument): Promise<'PASS' | 'FAIL'> {
    const overlappingTrains = await Train.find({
      trackId: block.trackId,
      $or: [
        { entryTime: { $lte: block.endTime }, exitTime: { $gte: block.startTime } },
        { entryTime: { $gte: block.startTime, $lte: block.endTime } },
        { exitTime: { $gte: block.startTime, $lte: block.endTime } },
      ],
    }).exec();
    return this.passFail(overlappingTrains.length === 0);
  }

  /** Power isolation requirement */
  private static checkPowerIsolation(task: IMaintenanceTaskDocument, block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    if (!task.powerIsolationRequired) return 'PASS';
    // BlockWindow schema includes a boolean `powerAvailable`
    // @ts-ignore – property may exist depending on schema version
    return this.passFail((block as any).powerAvailable === true);
  }

  /** Track isolation requirement – permissive for now */
  private static checkTrackIsolation(_task: IMaintenanceTaskDocument, _block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    return 'PASS';
  }

  /** Resource availability – simplified (always PASS) */
  private static async checkResources(_task: IMaintenanceTaskDocument, _block: IBlockWindowDocument): Promise<'PASS' | 'FAIL'> {
    // In a real implementation we would map department → resourceType and check capacity.
    // For Phase 2 prototype we assume resources are sufficient.
    return 'PASS';
  }

  /** Preferred time window compatibility – simplified (always PASS) */
  private static checkTimeWindow(_task: IMaintenanceTaskDocument, _block: IBlockWindowDocument): 'PASS' | 'FAIL' {
    return 'PASS';
  }

  /** Main entry point: evaluate feasibility for a given task and block */
  static async evaluate(taskId: string, blockId: string): Promise<FeasibilityResult> {
    const [task, block] = await Promise.all([
      MaintenanceTask.findOne({ taskId, status: { $in: ELIGIBLE_TASK_STATUSES } }).exec(),
      BlockWindow.findOne({ blockId, status: { $in: ELIGIBLE_BLOCK_STATUSES } }).exec(),
    ]);

    if (!task) {
      throw new Error(`Task ${taskId} not found or not eligible`);
    }
    if (!block) {
      throw new Error(`Block ${blockId} not found or not eligible`);
    }

    const checks = {
      section: this.checkSection(task, block),
      track: this.checkTrack(task, block),
      workZone: this.checkWorkZone(task, block),
      blockType: this.checkBlockType(task, block),
      duration: this.checkDuration(task, block),
      trainConflict: await this.checkTrainConflict(block),
      powerIsolation: this.checkPowerIsolation(task, block),
      trackIsolation: this.checkTrackIsolation(task, block),
      resources: await this.checkResources(task, block),
      timeWindow: this.checkTimeWindow(task, block),
    };

    const failedReasons = Object.entries(checks)
      .filter(([, result]) => result === 'FAIL')
      .map(([key]) => `${key} check failed`);

    const feasible = failedReasons.length === 0;

    return {
      feasible,
      checks: checks as FeasibilityResult['checks'],
      reasons: failedReasons,
    };
  }
}
