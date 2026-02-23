import { Router } from 'express';
import * as cashRegisterController from '../controllers/cashRegister.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';

const router = Router();

router.use(requireAuth);
router.use(requireTenant);

router.get('/', cashRegisterController.getCashRegisters);
router.post('/', cashRegisterController.addCashRegister);
router.put('/:id', cashRegisterController.updateCashRegister);
router.delete('/:id', cashRegisterController.deleteCashRegister);

export default router;
