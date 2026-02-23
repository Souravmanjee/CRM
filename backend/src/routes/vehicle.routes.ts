import { Router } from 'express';
import * as vehicleController from '../controllers/vehicle.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';

const router = Router();

router.use(requireAuth);
router.use(requireTenant);

router.get('/', vehicleController.getVehicleLogs);
router.post('/', vehicleController.addVehicleLog);
router.put('/:id', vehicleController.updateVehicleLog);
router.delete('/:id', vehicleController.deleteVehicleLog);

export default router;
