/**
 * RailBlock AI — Phase 1
 * MaintenanceTask Mongoose model.
 * Central entity — represents a pending or scheduled railway maintenance activity.
 * Phase 2 will use this model for risk scoring and block opportunity detection.
 */

import { Schema, model, Document } from 'mongoose';
import { DEPARTMENTS, TASK_STATUSES, BLOCK_TYPES } from '../constants/railway.constants.js';

export interface IMaintenanceTaskDocument extends Document {
  taskId: string;
  assetId: string;
  sectionId: string;
  department: string;
  taskType: string;
  description: string;
  severity: number;
  assetCriticality: number;
  safetyCritical: boolean;
  dueDate: Date;
  overdueDays: number;
  estimatedDurationMinutes: number;
  minimumDurationMinutes: number;
  maximumDurationMinutes: number;
  requiredBlockType: string;
  powerIsolationRequired: boolean;
  trackIsolationRequired: boolean;
  preferredStartTime: string;
  preferredEndTime: string;
  trackId: string;
  chainageStart: number;
  chainageEnd: number;
  workZoneId: string;
  status: string;
}

const maintenanceTaskSchema = new Schema<IMaintenanceTaskDocument>(
  {
    taskId: {
      type: String,
      required: [true, 'taskId is required'],
      unique: true,
      trim: true,
    },
    assetId: {
      type: String,
      required: [true, 'assetId is required'],
      trim: true,
      index: true,
    },
    sectionId: {
      type: String,
      required: [true, 'sectionId is required'],
      trim: true,
      index: true,
    },
    department: {
      type: String,
      required: [true, 'department is required'],
      enum: { values: DEPARTMENTS, message: 'Invalid department: {VALUE}' },
      index: true,
    },
    taskType: { type: String, required: [true, 'taskType is required'], trim: true },
    description: { type: String, required: [true, 'description is required'], trim: true },
    severity: {
      type: Number,
      required: [true, 'severity is required'],
      min: [1, 'severity must be >= 1'],
      max: [10, 'severity must be <= 10'],
    },
    assetCriticality: {
      type: Number,
      required: [true, 'assetCriticality is required'],
      min: [1, 'assetCriticality must be >= 1'],
      max: [10, 'assetCriticality must be <= 10'],
    },
    safetyCritical: {
      type: Boolean,
      required: [true, 'safetyCritical is required'],
      index: true,
    },
    dueDate: { type: Date, required: [true, 'dueDate is required'], index: true },
    overdueDays: { type: Number, required: [true, 'overdueDays is required'], min: 0, default: 0 },
    estimatedDurationMinutes: {
      type: Number,
      required: [true, 'estimatedDurationMinutes is required'],
      min: [1, 'estimatedDurationMinutes must be >= 1'],
    },
    minimumDurationMinutes: {
      type: Number,
      required: [true, 'minimumDurationMinutes is required'],
      min: [1, 'minimumDurationMinutes must be >= 1'],
    },
    maximumDurationMinutes: {
      type: Number,
      required: [true, 'maximumDurationMinutes is required'],
      min: [1, 'maximumDurationMinutes must be >= 1'],
    },
    requiredBlockType: {
      type: String,
      required: [true, 'requiredBlockType is required'],
      enum: { values: BLOCK_TYPES, message: 'Invalid requiredBlockType: {VALUE}' },
    },
    powerIsolationRequired: {
      type: Boolean,
      required: [true, 'powerIsolationRequired is required'],
    },
    trackIsolationRequired: {
      type: Boolean,
      required: [true, 'trackIsolationRequired is required'],
    },
    preferredStartTime: {
      type: String,
      required: [true, 'preferredStartTime is required'],
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'preferredStartTime must be HH:MM format'],
    },
    preferredEndTime: {
      type: String,
      required: [true, 'preferredEndTime is required'],
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'preferredEndTime must be HH:MM format'],
    },
    trackId: { type: String, required: [true, 'trackId is required'], trim: true, index: true },
    chainageStart: {
      type: Number,
      required: [true, 'chainageStart is required'],
      min: [0, 'chainageStart must be >= 0'],
    },
    chainageEnd: {
      type: Number,
      required: [true, 'chainageEnd is required'],
      min: [0, 'chainageEnd must be >= 0'],
    },
    workZoneId: {
      type: String,
      required: [true, 'workZoneId is required'],
      trim: true,
      index: true,
    },
    status: {
      type: String,
      required: [true, 'status is required'],
      enum: { values: TASK_STATUSES, message: 'Invalid status: {VALUE}' },
      index: true,
      default: 'PENDING',
    },
  },
  { timestamps: true, collection: 'maintenanceTasks' },
);


maintenanceTaskSchema.index({ sectionId: 1, status: 1 });
maintenanceTaskSchema.index({ sectionId: 1, trackId: 1, workZoneId: 1 });
maintenanceTaskSchema.index({ department: 1, status: 1 });
maintenanceTaskSchema.index({ dueDate: 1, status: 1 });
maintenanceTaskSchema.index({ safetyCritical: 1, severity: -1 });

export const MaintenanceTask = model<IMaintenanceTaskDocument>(
  'MaintenanceTask',
  maintenanceTaskSchema,
);
