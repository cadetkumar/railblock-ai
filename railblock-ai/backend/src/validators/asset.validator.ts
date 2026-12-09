import { z } from 'zod';
import { DEPARTMENTS, ALL_ASSET_TYPES, ASSET_STATUSES } from '../constants/railway.constants.js';

export const CreateAssetSchema = z.object({
  assetId: z.string().min(1).trim(),
  sectionId: z.string().min(1).trim(),
  department: z.enum(DEPARTMENTS),
  assetType: z.enum(ALL_ASSET_TYPES),
  assetName: z.string().min(1).trim(),
  trackId: z.string().min(1).trim(),
  chainage: z.number().min(0),
  criticality: z.number().int().min(1).max(10),
  conditionScore: z.number().min(0).max(100),
  installationDate: z.coerce.date(),
  lastMaintenanceDate: z.coerce.date(),
  nextDueDate: z.coerce.date(),
  status: z.enum(ASSET_STATUSES),
});

export const UpdateAssetSchema = CreateAssetSchema.partial().omit({ assetId: true });

export type CreateAssetInput = z.infer<typeof CreateAssetSchema>;
export type UpdateAssetInput = z.infer<typeof UpdateAssetSchema>;
