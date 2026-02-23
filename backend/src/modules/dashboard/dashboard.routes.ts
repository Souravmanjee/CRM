import { Router } from 'express';
import * as dashboardController from './dashboard.controller';
import { requireAuth } from '../../middleware/auth.middleware';
import { requireTenant } from '../../middleware/tenant.middleware';

const router = Router();

router.use(requireAuth);
router.use(requireTenant);

router.get('/summary', dashboardController.getDashboardSummary);

export default router;
