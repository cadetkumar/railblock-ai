/**
 * RailBlock AI — Phase 1
 * Dashboard controller — returns real MongoDB-derived metrics only.
 * Does NOT return AI scores, risk scores, or optimization results.
 */

import type { Request, Response, NextFunction } from 'express';
import { Section } from '../models/Section';
import { Asset } from '../models/Asset';
import { MaintenanceTask } from '../models/MaintenanceTask';
import { BlockWindow } from '../models/BlockWindow';
import { Resource } from '../models/Resource';
import { sendSuccess } from '../utils/apiResponse';

export async function getDashboard(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const [
      totalSections,
      totalAssets,
      totalTasks,
      pendingTasks,
      criticalTasks,
      availableBlocks,
      upcomingBlocks,
      deptDist,
      sectionSummary,
    ] = await Promise.all([
      Section.countDocuments(),
      Asset.countDocuments(),
      MaintenanceTask.countDocuments(),
      MaintenanceTask.countDocuments({ status: 'PENDING' }),
      MaintenanceTask.countDocuments({ severity: { $gte: 8 }, status: { $in: ['PENDING', 'SCHEDULED'] } }),
      BlockWindow.countDocuments({ available: true, status: 'AVAILABLE' }),
      BlockWindow.countDocuments({ startTime: { $gte: now, $lte: nextWeek }, available: true }),
      MaintenanceTask.aggregate([
        { $group: { _id: '$department', count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      Section.aggregate([
        {
          $lookup: {
            from: 'maintenanceTasks',
            localField: 'sectionId',
            foreignField: 'sectionId',
            as: 'tasks',
          },
        },
        {
          $project: {
            _id: 0,
            sectionId: 1,
            sectionName: 1,
            taskCount: { $size: '$tasks' },
            pendingTasks: {
              $size: {
                $filter: {
                  input: '$tasks',
                  cond: { $eq: ['$$this.status', 'PENDING'] },
                },
              },
            },
          },
        },
        { $sort: { sectionId: 1 } },
      ]),
    ]);

    sendSuccess(res, {
      totals: {
        sections: totalSections,
        assets: totalAssets,
        maintenanceTasks: totalTasks,
      },
      tasks: {
        pending: pendingTasks,
        critical: criticalTasks,
      },
      blocks: {
        available: availableBlocks,
        upcomingThisWeek: upcomingBlocks,
      },
      departmentDistribution: deptDist.map((d: { _id: string; count: number }) => ({
        department: d._id,
        count: d.count,
      })),
      sectionSummary,
      generatedAt: now.toISOString(),
      disclaimer: 'Synthetic prototype data — not live Indian Railways data.',
    });
  } catch (err) {
    next(err);
  }
}
