/**
 * RailBlock AI — Phase 1
 * BlockWindow Mongoose model.
 * Represents a candidate maintenance block (time window) on a section/track.
 * Phase 2 will match maintenance tasks against available block windows.
 */

import { Schema, model, Document } from 'mongoose';
import { BLOCK_TYPES, BLOCK_STATUSES, BLOCK_SOURCES } from '../constants/railway.constants.js';

export interface IBlockWindowDocument extends Document {
  blockId: string;
  sectionId: string;
  trackId: string;
  startTime: Date;
  endTime: Date;
  durationMinutes: number;
  blockType: string;
  powerAvailable: boolean;
  available: boolean;
  status: string;
  source: string;
}

const blockWindowSchema = new Schema<IBlockWindowDocument>(
  {
    blockId: {
      type: String,
      required: [true, 'blockId is required'],
      unique: true,
      trim: true,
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
    startTime: { type: Date, required: [true, 'startTime is required'], index: true },
    endTime: { type: Date, required: [true, 'endTime is required'], index: true },
    durationMinutes: {
      type: Number,
      required: [true, 'durationMinutes is required'],
      min: [1, 'durationMinutes must be >= 1'],
    },
    blockType: {
      type: String,
      required: [true, 'blockType is required'],
      enum: { values: BLOCK_TYPES, message: 'Invalid blockType: {VALUE}' },
      index: true,
    },
    powerAvailable: { type: Boolean, required: [true, 'powerAvailable is required'] },
    available: { type: Boolean, required: [true, 'available is required'], index: true },
    status: {
      type: String,
      required: [true, 'status is required'],
      enum: { values: BLOCK_STATUSES, message: 'Invalid status: {VALUE}' },
      index: true,
      default: 'AVAILABLE',
    },
    source: {
      type: String,
      required: [true, 'source is required'],
      enum: { values: BLOCK_SOURCES, message: 'Invalid source: {VALUE}' },
      default: 'SYSTEM',
    },
  },
  { timestamps: true, collection: 'blockWindows' },
);


blockWindowSchema.index({ sectionId: 1, trackId: 1 });
blockWindowSchema.index({ sectionId: 1, blockType: 1, available: 1 });
blockWindowSchema.index({ startTime: 1, endTime: 1 });
blockWindowSchema.index({ sectionId: 1, startTime: 1, endTime: 1, available: 1 });

export const BlockWindow = model<IBlockWindowDocument>('BlockWindow', blockWindowSchema);
