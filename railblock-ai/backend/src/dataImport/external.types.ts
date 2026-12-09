import { z } from 'zod';

export const ExternalSectionSchema = z.object({
  section_id: z.string().min(1),
  section_name: z.string(),
  source_station: z.string(),
  destination_station: z.string(),
  division: z.string().optional(),
  zone: z.string().optional(),
  distance_km: z.number().nonnegative(),
  number_of_tracks: z.number().int().min(1),
  electrified: z.boolean(),
});
export type ExternalSection = z.infer<typeof ExternalSectionSchema>;

export const ExternalMaintenanceTaskSchema = z.object({
  task_id: z.string().min(1),
  asset_id: z.string().min(1),
  section_id: z.string().min(1),
  task_type: z.string(),
  defect_type: z.string(),
  severity: z.number().min(1).max(5),
  criticality: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
  inspection_date: z.string().optional(),
  reported_date: z.string(),
  due_date: z.string(),
  estimated_duration_hours: z.number().positive(),
  required_team_size: z.number().optional(),
  safety_impact: z.enum(['HIGH', 'MEDIUM', 'LOW']),
  status: z.string(),
  asset_type: z.string().optional(),
  power_block_required: z.boolean().optional(),
  signal_block_required: z.boolean().optional(),
  track_block_required: z.boolean().optional(),
});
export type ExternalMaintenanceTask = z.infer<typeof ExternalMaintenanceTaskSchema>;

export const ExternalBlockHistorySchema = z.object({
  block_id: z.string().min(1),
  block_date: z.string(),
  section_id: z.string().min(1),
  block_start: z.string(),
  block_end: z.string(),
  block_duration_hours: z.number().positive(),
  departments_involved: z.string().optional(),
  status: z.string().optional(),
});
export type ExternalBlockHistory = z.infer<typeof ExternalBlockHistorySchema>;
