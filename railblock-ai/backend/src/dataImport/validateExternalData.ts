import { ExternalSectionSchema, ExternalMaintenanceTaskSchema, ExternalBlockHistorySchema } from './external.types.js';

export function validateExternalSection(data: any) {
  return ExternalSectionSchema.parse(data);
}

export function validateExternalMaintenanceTask(data: any) {
  return ExternalMaintenanceTaskSchema.parse(data);
}

export function validateExternalBlockHistory(data: any) {
  return ExternalBlockHistorySchema.parse(data);
}
