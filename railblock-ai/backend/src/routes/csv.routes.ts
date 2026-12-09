import { Router } from 'express';
import { getCsvDashboard } from '../controllers/csv.controller';

const router = Router();

router.get('/', getCsvDashboard);

export default router;
