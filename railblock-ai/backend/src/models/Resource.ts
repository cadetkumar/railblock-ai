/**
 * RailBlock AI — Phase 1
 * Resource Mongoose model.
 * Represents maintenance crew, machines, equipment, or inspection teams.
 */

import { Schema, model, Document } from 'mongoose';
import { DEPARTMENTS, RESOURCE_TYPES, RESOURCE_STATUSES } from '../constants/railway.constants.js';

export interface IResourceDocument extends Document {
  resourceId: string;
  department: string;
  resourceType: string;
  resourceName: string;
  capacity: number;
  availableFrom: Date;
  availableUntil: Date;
  sectionId: string;
  status: string;
}

const resourceSchema = new Schema<IResourceDocument>(
  {
    resourceId: {
      type: String,
      required: [true, 'resourceId is required'],
      unique: true,
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'department is required'],
      enum: { values: DEPARTMENTS, message: 'Invalid department: {VALUE}' },
      index: true,
    },
    resourceType: {
      type: String,
      required: [true, 'resourceType is required'],
      enum: { values: RESOURCE_TYPES, message: 'Invalid resourceType: {VALUE}' },
    },
    resourceName: { type: String, required: [true, 'resourceName is required'], trim: true },
    capacity: { type: Number, required: [true, 'capacity is required'], min: 1 },
    availableFrom: { type: Date, required: [true, 'availableFrom is required'], index: true },
    availableUntil: { type: Date, required: [true, 'availableUntil is required'], index: true },
    sectionId: {
      type: String,
      required: [true, 'sectionId is required'],
      trim: true,
      index: true,
    },
    status: {
      type: String,
      required: [true, 'status is required'],
      enum: { values: RESOURCE_STATUSES, message: 'Invalid status: {VALUE}' },
      index: true,
      default: 'AVAILABLE',
    },
  },
  { timestamps: true, collection: 'resources' },
);


resourceSchema.index({ sectionId: 1, department: 1 });
resourceSchema.index({ status: 1, availableFrom: 1, availableUntil: 1 });
resourceSchema.index({ department: 1, resourceType: 1 });

export const Resource = model<IResourceDocument>('Resource', resourceSchema);
