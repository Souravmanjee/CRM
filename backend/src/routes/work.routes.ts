import { Router } from 'express';
import * as workController from '../controllers/work.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';

const router = Router();

router.use(requireAuth);
router.use(requireTenant);

router.get('/', workController.getWorks);
router.post('/', workController.addWork);
router.put('/:id', workController.updateWork);
router.delete('/:id', workController.deleteWork);

export default router;
