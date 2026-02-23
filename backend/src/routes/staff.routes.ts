import express from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';
import {
    getEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    markAttendance
} from '../controllers/staff.controller';

const router = express.Router();

router.use(requireAuth);
router.use(requireTenant);

router.route('/')
    .get(getEmployees)
    .post(addEmployee);

router.route('/attendance')
    .post(markAttendance);

router.route('/:id')
    .put(updateEmployee)
    .delete(deleteEmployee);

export default router;
