import express from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import { requireTenant } from '../middleware/tenant.middleware';
import {
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense
} from '../controllers/expense.controller';

const router = express.Router();

router.use(requireAuth);
router.use(requireTenant);

router.route('/')
    .get(getExpenses)
    .post(addExpense);

router.route('/:id')
    .put(updateExpense)
    .delete(deleteExpense);

export default router;
