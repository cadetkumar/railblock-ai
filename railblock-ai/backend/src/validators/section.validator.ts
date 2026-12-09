import { z } from 'zod';
import { ZONES, DIVISIONS } from '../constants/railway.constants.js';

export const CreateSectionSchema = z.object({
  sectionId: z.string().min(1).trim(),
  sectionName: z.string().min(1).trim(),
  fromStation: z.string().min(1).trim(),
  toStation: z.string().min(1).trim(),
  division: z.enum(DIVISIONS),
  zone: z.enum(ZONES),
  distanceKm: z.number().positive(),
  numberOfTracks: z.number().int().min(1),
  electrified: z.boolean(),
  active: z.boolean().default(true),
});

export const UpdateSectionSchema = CreateSectionSchema.partial().omit({ sectionId: true });

export type CreateSectionInput = z.infer<typeof CreateSectionSchema>;
export type UpdateSectionInput = z.infer<typeof UpdateSectionSchema>;
