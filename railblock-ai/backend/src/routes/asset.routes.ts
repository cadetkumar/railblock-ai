import { Router } from 'express';
import { validate } from '../middleware/validation.middleware';
import { CreateAssetSchema, UpdateAssetSchema } from '../validators/asset.validator';
import * as ctrl from '../controllers/asset.controller';

const router = Router();
router.get('/', ctrl.list);
router.get('/:assetId', ctrl.getById);
router.post('/', validate(CreateAssetSchema), ctrl.create);
router.patch('/:assetId', validate(UpdateAssetSchema), ctrl.update);
export default router;
