import { z } from 'zod';
import { TRAIN_TYPES, TRAIN_PRIORITIES } from '../constants/railway.constants.js';

const TrainBaseSchema = z
  .object({
    trainId: z.string().min(1).trim(),
    trainName: z.string().min(1).trim(),
    trainType: z.enum(TRAIN_TYPES),
    sectionId: z.string().min(1).trim(),
    trackId: z.string().min(1).trim(),
    entryTime: z.coerce.date(),
    exitTime: z.coerce.date(),
    priority: z.enum(TRAIN_PRIORITIES),
    isPassenger: z.boolean(),
    isFreight: z.boolean(),
  });

const superRefineTrain = (data: z.infer<typeof TrainBaseSchema>, ctx: z.RefinementCtx) => {
    if (data.exitTime <= data.entryTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'exitTime must be after entryTime',
        path: ['exitTime'],
      });
    }
};

export const CreateTrainSchema = TrainBaseSchema.superRefine(superRefineTrain);

export const UpdateTrainSchema = TrainBaseSchema.partial().omit({ trainId: true }).superRefine((data, ctx) => {
  if (data.entryTime !== undefined && data.exitTime !== undefined) {
    if (data.exitTime <= data.entryTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'exitTime must be after entryTime',
        path: ['exitTime'],
      });
    }
  }
});

export type CreateTrainInput = z.infer<typeof CreateTrainSchema>;
export type UpdateTrainInput = z.infer<typeof UpdateTrainSchema>;
