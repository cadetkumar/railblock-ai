import { Router } from 'express';
import { getBlockOpportunity } from '../controllers/opportunity.controller.js';
import { validateOpportunityParams } from '../validators/opportunity.validator.js';

/**
 * Routes for block‑opportunity analysis.
 * GET /api/v1/opportunity/:blockId
 */
const router = Router();

router.get('/:blockId', validateOpportunityParams, getBlockOpportunity);

export default router;
