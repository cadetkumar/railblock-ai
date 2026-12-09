// src/routes/optimization.routes.ts

/**
 * RailBlock AI — Phase 3
 * Optimization routes – mounted under /api/v1/optimization.
 */

import { Router } from 'express';
import {
  runOptimization,
  getOptimizationById,
  runScenario,
  getBaseline,
  getExplanation,
} from '../controllers/optimization.controller.js';
import { requireRole } from '../middleware/auth.middleware';

const router = Router();

// POST /api/v1/optimization/run
router.post('/run', requireRole(['PLANNER', 'ADMIN']), runOptimization);

// POST /api/v1/optimization/scenario
router.post('/scenario', requireRole(['PLANNER', 'ADMIN']), runScenario);

// GET /api/v1/optimization/:id
router.get('/:id', getOptimizationById);

// GET /api/v1/optimization/:id/baseline
router.get('/:id/baseline', getBaseline);

// GET /api/v1/optimization/:id/explanation
router.get('/:id/explanation', getExplanation);

export default router;
