import { Router } from 'express';
import * as extraController from '../controllers/extra.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';

const router = Router();

router.use(requireAuth);
router.use(requireTenant);

router.get('/', extraController.getExtraExpenses);
router.post('/', extraController.addExtraExpense);
router.put('/:id', extraController.updateExtraExpense);
router.delete('/:id', extraController.deleteExtraExpense);

export default router;
