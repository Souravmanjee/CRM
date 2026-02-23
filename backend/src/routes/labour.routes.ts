import { Router } from 'express';
import * as labourController from '../controllers/labour.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';

const router = Router();

router.use(requireAuth);
router.use(requireTenant);

router.get('/', labourController.getLabours);
router.post('/', labourController.addLabour);
router.put('/:id', labourController.updateLabour);
router.delete('/:id', labourController.deleteLabour);

export default router;
