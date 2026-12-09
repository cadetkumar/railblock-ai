import { Router } from 'express';
import { validate } from '../middleware/validation.middleware';
import { CreateResourceSchema, UpdateResourceSchema } from '../validators/resource.validator';
import * as ctrl from '../controllers/resource.controller';

const router = Router();
router.get('/', ctrl.list);
router.get('/:resourceId', ctrl.getById);
router.post('/', validate(CreateResourceSchema), ctrl.create);
router.patch('/:resourceId', validate(UpdateResourceSchema), ctrl.update);
export default router;
