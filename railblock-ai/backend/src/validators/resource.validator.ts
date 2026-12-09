import { z } from 'zod';
import { DEPARTMENTS, RESOURCE_TYPES, RESOURCE_STATUSES } from '../constants/railway.constants.js';

const ResourceBaseSchema = z
  .object({
    resourceId: z.string().min(1).trim(),
    department: z.enum(DEPARTMENTS),
    resourceType: z.enum(RESOURCE_TYPES),
    resourceName: z.string().min(1).trim(),
    capacity: z.number().int().min(1),
    availableFrom: z.coerce.date(),
    availableUntil: z.coerce.date(),
    sectionId: z.string().min(1).trim(),
    status: z.enum(RESOURCE_STATUSES).default('AVAILABLE'),
  });

const superRefineResource = (data: z.infer<typeof ResourceBaseSchema>, ctx: z.RefinementCtx) => {
    if (data.availableUntil <= data.availableFrom) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'availableUntil must be after availableFrom',
        path: ['availableUntil'],
      });
    }
};

export const CreateResourceSchema = ResourceBaseSchema.superRefine(superRefineResource);

export const UpdateResourceSchema = ResourceBaseSchema.partial().omit({ resourceId: true }).superRefine((data, ctx) => {
  if (data.availableFrom !== undefined && data.availableUntil !== undefined) {
    if (data.availableUntil <= data.availableFrom) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'availableUntil must be after availableFrom',
        path: ['availableUntil'],
      });
    }
  }
});

export type CreateResourceInput = z.infer<typeof CreateResourceSchema>;
export type UpdateResourceInput = z.infer<typeof UpdateResourceSchema>;
