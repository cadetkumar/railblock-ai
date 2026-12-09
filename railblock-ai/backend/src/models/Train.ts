/**
 * RailBlock AI — Phase 1
 * Train Mongoose model.
 * Represents train occupancy on a section/track for a time window.
 * Phase 2 will use entryTime/exitTime for block conflict detection.
 */

import { Schema, model, Document } from 'mongoose';
import { TRAIN_TYPES, TRAIN_PRIORITIES } from '../constants/railway.constants.js';

export interface ITrainDocument extends Document {
  trainId: string;
  trainName: string;
  trainType: string;
  sectionId: string;
  trackId: string;
  entryTime: Date;
  exitTime: Date;
  priority: string;
  isPassenger: boolean;
  isFreight: boolean;
}

const trainSchema = new Schema<ITrainDocument>(
  {
    trainId: {
      type: String,
      required: [true, 'trainId is required'],
      unique: true,
      trim: true,
    },
    trainName: { type: String, required: [true, 'trainName is required'], trim: true },
    trainType: {
      type: String,
      required: [true, 'trainType is required'],
      enum: { values: TRAIN_TYPES, message: 'Invalid trainType: {VALUE}' },
    },
    sectionId: {
      type: String,
      required: [true, 'sectionId is required'],
      trim: true,
      index: true,
    },
    trackId: {
      type: String,
      required: [true, 'trackId is required'],
      trim: true,
      index: true,
    },
    entryTime: { type: Date, required: [true, 'entryTime is required'], index: true },
    exitTime: { type: Date, required: [true, 'exitTime is required'], index: true },
    priority: {
      type: String,
      required: [true, 'priority is required'],
      enum: { values: TRAIN_PRIORITIES, message: 'Invalid priority: {VALUE}' },
    },
    isPassenger: { type: Boolean, required: [true, 'isPassenger is required'] },
    isFreight: { type: Boolean, required: [true, 'isFreight is required'] },
  },
  { timestamps: true, collection: 'trains' },
);


trainSchema.index({ sectionId: 1, trackId: 1 });
trainSchema.index({ entryTime: 1, exitTime: 1 });
trainSchema.index({ sectionId: 1, entryTime: 1, exitTime: 1 });

export const Train = model<ITrainDocument>('Train', trainSchema);
