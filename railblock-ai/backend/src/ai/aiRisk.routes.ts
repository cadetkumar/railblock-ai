import { Router } from 'express';
import { predictSingle, predictBatch, checkHealth } from './aiRisk.controller.js';

const router = Router();

router.get('/health', checkHealth);
router.post('/predict', predictSingle);
router.post('/predict-batch', predictBatch);

export { router as aiRiskRoutes };
