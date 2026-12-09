import { Router } from 'express';
import { validate } from '../middleware/validation.middleware';
import { CreateTaskSchema, UpdateTaskSchema } from '../validators/task.validator';
import * as ctrl from '../controllers/task.controller';

const router = Router();
router.get('/', ctrl.list);
router.get('/:taskId', ctrl.getById);
router.post('/', validate(CreateTaskSchema), ctrl.create);
router.patch('/:taskId', validate(UpdateTaskSchema), ctrl.update);
export default router;
