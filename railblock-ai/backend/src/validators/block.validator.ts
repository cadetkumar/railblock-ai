import { z } from 'zod';
import { BLOCK_TYPES, BLOCK_STATUSES, BLOCK_SOURCES } from '../constants/railway.constants.js';

const BlockBaseSchema = z
  .object({
    blockId: z.string().min(1).trim(),
    sectionId: z.string().min(1).trim(),
    trackId: z.string().min(1).trim(),
    startTime: z.coerce.date(),
    endTime: z.coerce.date(),
    durationMinutes: z.number().int().min(1),
    blockType: z.enum(BLOCK_TYPES),
    powerAvailable: z.boolean(),
    available: z.boolean().default(true),
    status: z.enum(BLOCK_STATUSES).default('AVAILABLE'),
    source: z.enum(BLOCK_SOURCES).default('SYSTEM'),
  });

const superRefineBlock = (data: z.infer<typeof BlockBaseSchema>, ctx: z.RefinementCtx) => {
    if (data.endTime <= data.startTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'endTime must be after startTime',
        path: ['endTime'],
      });
    }
    const computed = Math.round(
      (data.endTime.getTime() - data.startTime.getTime()) / 60000,
    );
    if (Math.abs(computed - data.durationMinutes) > 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `durationMinutes (${data.durationMinutes}) does not match startTime/endTime difference (${computed} min)`,
        path: ['durationMinutes'],
      });
    }
};

export const CreateBlockSchema = BlockBaseSchema.superRefine(superRefineBlock);

export const UpdateBlockSchema = BlockBaseSchema.partial().omit({ blockId: true }).superRefine((data, ctx) => {
  if (data.startTime !== undefined && data.endTime !== undefined) {
    if (data.endTime <= data.startTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'endTime must be after startTime',
        path: ['endTime'],
      });
    }
  }
  if (data.startTime !== undefined && data.endTime !== undefined && data.durationMinutes !== undefined) {
    const computed = Math.round(
      (data.endTime.getTime() - data.startTime.getTime()) / 60000,
    );
    if (Math.abs(computed - data.durationMinutes) > 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `durationMinutes (${data.durationMinutes}) does not match startTime/endTime difference (${computed} min)`,
        path: ['durationMinutes'],
      });
    }
  }
});

export type CreateBlockInput = z.infer<typeof CreateBlockSchema>;
export type UpdateBlockInput = z.infer<typeof UpdateBlockSchema>;
