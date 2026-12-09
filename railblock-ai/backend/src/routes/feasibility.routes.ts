import { Router } from 'express';
import { getFeasibility } from '../controllers/feasibility.controller.js';
import { validateFeasibilityParams } from '../validators/feasibility.validator.js';

/**
 * Routes for feasibility checks.
 * GET /api/v1/feasibility/:taskId/:blockId
 */
const router = Router();

router.get('/:taskId/:blockId', validateFeasibilityParams, getFeasibility);

export default router;
