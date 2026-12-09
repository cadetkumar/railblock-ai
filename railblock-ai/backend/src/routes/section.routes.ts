import { Router } from 'express';
import { validate } from '../middleware/validation.middleware';
import { CreateSectionSchema, UpdateSectionSchema } from '../validators/section.validator';
import * as ctrl from '../controllers/section.controller';

const router = Router();
router.get('/', ctrl.list);
router.get('/:sectionId', ctrl.getById);
router.post('/', validate(CreateSectionSchema), ctrl.create);
router.patch('/:sectionId', validate(UpdateSectionSchema), ctrl.update);
export default router;
