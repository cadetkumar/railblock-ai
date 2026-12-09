import { Router } from 'express';
import { getTaskPriorities, getTaskPriority } from '../controllers/risk.controller.js';
import { validateRiskQuery } from '../validators/risk.validator.js';
const router = Router();

// List priorities for all eligible tasks (supports pagination via query params)
router.get('/tasks', validateRiskQuery, getTaskPriorities);

// Get priority for a single task by ID
router.get('/tasks/:taskId', getTaskPriority);

export default router;
