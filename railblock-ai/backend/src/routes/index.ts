/**
 * RailBlock AI — Phase 1
 * Central router — mounts all /api/v1/* sub-routes.
 */

import { Router } from 'express';
import { getDashboard } from '../controllers/dashboard.controller';
import sectionRoutes from './section.routes';
import assetRoutes from './asset.routes';
import taskRoutes from './task.routes';
import trainRoutes from './train.routes';
import blockRoutes from './block.routes';
import resourceRoutes from './resource.routes';
import riskRoutes from './risk.routes';
import opportunityRoutes from './opportunity.routes';
import feasibilityRoutes from './feasibility.routes';
import optimizationRoutes from './optimization.routes.js';
import { aiRiskRoutes } from '../ai/aiRisk.routes.js';
import csvRoutes from './csv.routes';
import authRoutes from './auth.routes';
import { authenticate, requireRole } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.use('/auth', authRoutes);
router.use('/csv-dashboard', csvRoutes);

// Protected routes middleware
router.use(authenticate);

// Protected routes
router.get('/dashboard', getDashboard);
router.use('/sections', sectionRoutes);
router.use('/assets', assetRoutes);
router.use('/tasks', taskRoutes);
router.use('/trains', trainRoutes);
router.use('/blocks', blockRoutes);
router.use('/resources', resourceRoutes);
router.use('/risk', riskRoutes);

// Optimization / Analysis require specific role or just authenticate (they only require authenticate per prompt)
router.use('/opportunity', opportunityRoutes);
router.use('/feasibility', feasibilityRoutes);

// Protect optimization run endpoint to PLANNER and ADMIN
router.use('/optimization', optimizationRoutes);
router.use('/ai/risk', aiRiskRoutes);

export default router;
