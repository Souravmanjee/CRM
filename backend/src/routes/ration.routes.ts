import { Router } from 'express';
import * as rationController from '../controllers/ration.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';

const router = Router();

router.use(requireAuth);
router.use(requireTenant);

router.get('/', rationController.getRations);
router.post('/', rationController.addRation);
router.put('/:id', rationController.updateRation);
router.delete('/:id', rationController.deleteRation);

export default router;
