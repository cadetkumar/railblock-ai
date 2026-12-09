import { z } from 'zod';
import { DEPARTMENTS, TASK_STATUSES, BLOCK_TYPES } from '../constants/railway.constants.js';

const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const TaskBaseSchema = z
  .object({
    taskId: z.string().min(1).trim(),
    assetId: z.string().min(1).trim(),
    sectionId: z.string().min(1).trim(),
    department: z.enum(DEPARTMENTS),
    taskType: z.string().min(1).trim(),
    description: z.string().min(1).trim(),
    severity: z.number().int().min(1).max(10),
    assetCriticality: z.number().int().min(1).max(10),
    safetyCritical: z.boolean(),
    dueDate: z.coerce.date(),
    overdueDays: z.number().int().min(0).default(0),
    estimatedDurationMinutes: z.number().int().min(1),
    minimumDurationMinutes: z.number().int().min(1),
    maximumDurationMinutes: z.number().int().min(1),
    requiredBlockType: z.enum(BLOCK_TYPES),
    powerIsolationRequired: z.boolean(),
    trackIsolationRequired: z.boolean(),
    preferredStartTime: z.string().regex(timeRegex, 'Must be HH:MM format'),
    preferredEndTime: z.string().regex(timeRegex, 'Must be HH:MM format'),
    trackId: z.string().min(1).trim(),
    chainageStart: z.number().min(0),
    chainageEnd: z.number().min(0),
    workZoneId: z.string().min(1).trim(),
    status: z.enum(TASK_STATUSES).default('PENDING'),
  });

const superRefineTask = (data: z.infer<typeof TaskBaseSchema>, ctx: z.RefinementCtx) => {
    if (data.minimumDurationMinutes > data.estimatedDurationMinutes) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'minimumDurationMinutes must be <= estimatedDurationMinutes',
        path: ['minimumDurationMinutes'],
      });
    }
    if (data.estimatedDurationMinutes > data.maximumDurationMinutes) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'estimatedDurationMinutes must be <= maximumDurationMinutes',
        path: ['estimatedDurationMinutes'],
      });
    }
    if (data.chainageEnd < data.chainageStart) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'chainageEnd must be >= chainageStart',
        path: ['chainageEnd'],
      });
    }
    if (data.preferredEndTime <= data.preferredStartTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'preferredEndTime must be after preferredStartTime',
        path: ['preferredEndTime'],
      });
    }
};

export const CreateTaskSchema = TaskBaseSchema.superRefine(superRefineTask);

export const UpdateTaskSchema = TaskBaseSchema.partial().omit({ taskId: true }).superRefine((data, ctx) => {
  // Only apply refinements if all required fields are present in the update
  if (data.minimumDurationMinutes !== undefined && data.estimatedDurationMinutes !== undefined) {
    if (data.minimumDurationMinutes > data.estimatedDurationMinutes) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'minimumDurationMinutes must be <= estimatedDurationMinutes',
        path: ['minimumDurationMinutes'],
      });
    }
  }
  if (data.estimatedDurationMinutes !== undefined && data.maximumDurationMinutes !== undefined) {
    if (data.estimatedDurationMinutes > data.maximumDurationMinutes) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'estimatedDurationMinutes must be <= maximumDurationMinutes',
        path: ['estimatedDurationMinutes'],
      });
    }
  }
  if (data.chainageStart !== undefined && data.chainageEnd !== undefined) {
    if (data.chainageEnd < data.chainageStart) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'chainageEnd must be >= chainageStart',
        path: ['chainageEnd'],
      });
    }
  }
  if (data.preferredStartTime !== undefined && data.preferredEndTime !== undefined) {
    if (data.preferredEndTime <= data.preferredStartTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'preferredEndTime must be after preferredStartTime',
        path: ['preferredEndTime'],
      });
    }
  }
});

export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
