import { Router } from 'express';
import { validate } from '../middleware/validation.middleware';
import { CreateBlockSchema, UpdateBlockSchema } from '../validators/block.validator';
import * as ctrl from '../controllers/block.controller';

const router = Router();
router.get('/', ctrl.list);
router.get('/:blockId', ctrl.getById);
router.post('/', validate(CreateBlockSchema), ctrl.create);
router.patch('/:blockId', validate(UpdateBlockSchema), ctrl.update);
export default router;
