/**
 * RailBlock AI — Phase 1
 * Section Mongoose model.
 * A section represents a railway line segment between two stations.
 */

import { Schema, model, Document } from 'mongoose';
import { ZONES, DIVISIONS } from '../constants/railway.constants.js';

export interface ISectionDocument extends Document {
  sectionId: string;
  sectionName: string;
  fromStation: string;
  toStation: string;
  division: string;
  zone: string;
  distanceKm: number;
  numberOfTracks: number;
  electrified: boolean;
  active: boolean;
}

const sectionSchema = new Schema<ISectionDocument>(
  {
    sectionId: {
      type: String,
      required: [true, 'sectionId is required'],
      unique: true,
      trim: true,
      index: true,
    },
    sectionName: { type: String, required: [true, 'sectionName is required'], trim: true },
    fromStation: { type: String, required: [true, 'fromStation is required'], trim: true },
    toStation: { type: String, required: [true, 'toStation is required'], trim: true },
    division: {
      type: String,
      required: [true, 'division is required'],
      enum: { values: DIVISIONS, message: 'Invalid division: {VALUE}' },
    },
    zone: {
      type: String,
      required: [true, 'zone is required'],
      enum: { values: ZONES, message: 'Invalid zone: {VALUE}' },
    },
    distanceKm: { type: Number, required: [true, 'distanceKm is required'], min: 0 },
    numberOfTracks: { type: Number, required: [true, 'numberOfTracks is required'], min: 1 },
    electrified: { type: Boolean, required: [true, 'electrified is required'] },
    active: { type: Boolean, required: [true, 'active is required'], default: true },
  },
  { timestamps: true, collection: 'sections' },
);

sectionSchema.index({ zone: 1 });
sectionSchema.index({ division: 1 });
sectionSchema.index({ active: 1 });

export const Section = model<ISectionDocument>('Section', sectionSchema);
