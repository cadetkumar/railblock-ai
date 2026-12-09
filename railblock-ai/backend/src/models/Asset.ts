/**
 * RailBlock AI — Phase 1
 * Asset Mongoose model.
 * An asset is a physical railway infrastructure item belonging to a section.
 */

import { Schema, model, Document } from 'mongoose';
import {
  DEPARTMENTS,
  ALL_ASSET_TYPES,
  ASSET_STATUSES,
} from '../constants/railway.constants.js';

export interface IAssetDocument extends Document {
  assetId: string;
  sectionId: string;
  department: string;
  assetType: string;
  assetName: string;
  trackId: string;
  chainage: number;
  criticality: number;
  conditionScore: number;
  installationDate: Date;
  lastMaintenanceDate: Date;
  nextDueDate: Date;
  status: string;
}

const assetSchema = new Schema<IAssetDocument>(
  {
    assetId: {
      type: String,
      required: [true, 'assetId is required'],
      unique: true,
      trim: true,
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
    assetType: {
      type: String,
      required: [true, 'assetType is required'],
      enum: { values: ALL_ASSET_TYPES, message: 'Invalid assetType: {VALUE}' },
    },
    assetName: { type: String, required: [true, 'assetName is required'], trim: true },
    trackId: { type: String, required: [true, 'trackId is required'], trim: true },
    chainage: { type: Number, required: [true, 'chainage is required'], min: 0 },
    criticality: {
      type: Number,
      required: [true, 'criticality is required'],
      min: 1,
      max: 10,
      index: true,
    },
    conditionScore: {
      type: Number,
      required: [true, 'conditionScore is required'],
      min: 0,
      max: 100,
    },
    installationDate: { type: Date, required: [true, 'installationDate is required'] },
    lastMaintenanceDate: { type: Date, required: [true, 'lastMaintenanceDate is required'] },
    nextDueDate: { type: Date, required: [true, 'nextDueDate is required'] },
    status: {
      type: String,
      required: [true, 'status is required'],
      enum: { values: ASSET_STATUSES, message: 'Invalid status: {VALUE}' },
      index: true,
    },
  },
  { timestamps: true, collection: 'assets' },
);


assetSchema.index({ sectionId: 1, department: 1 });
assetSchema.index({ status: 1, criticality: -1 });
assetSchema.index({ assetType: 1 });

export const Asset = model<IAssetDocument>('Asset', assetSchema);
