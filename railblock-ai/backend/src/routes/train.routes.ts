import { Router } from 'express';
import { validate } from '../middleware/validation.middleware';
import { CreateTrainSchema, UpdateTrainSchema } from '../validators/train.validator';
import * as ctrl from '../controllers/train.controller';

const router = Router();
router.get('/', ctrl.list);
router.get('/:trainId', ctrl.getById);
router.post('/', validate(CreateTrainSchema), ctrl.create);
router.patch('/:trainId', validate(UpdateTrainSchema), ctrl.update);
export default router;
