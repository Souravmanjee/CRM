import express from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import {
    getBusinesses,
    getBusinessById,
    createBusiness,
    updateBusiness,
    deleteBusiness,
} from '../controllers/business.controller';

const router = express.Router();

router.use(requireAuth);

router.route('/')
    .get(getBusinesses)
    .post(createBusiness);

router.route('/:id')
    .get(getBusinessById)
    .put(updateBusiness)
    .delete(deleteBusiness);

export default router;
