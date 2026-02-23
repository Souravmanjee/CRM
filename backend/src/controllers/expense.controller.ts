import { Response } from 'express';
import { TenantRequest } from '../middleware/tenant.middleware';
import { Expense } from '../models/Expense';

// @desc    Get all expenses for a business
// @route   GET /api/expenses
// @access  Private (Requires Tenant)
export const getExpenses = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const expenses = await Expense.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(expenses);
    } catch (error) {
        console.error('Error fetching expenses:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Add an expense
// @route   POST /api/expenses
// @access  Private (Requires Tenant)
export const addExpense = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const { amount, category, note, date } = req.body;

        if (!amount || !category) {
            res.status(400).json({ message: 'Amount and category are required' });
            return;
        }

        const expense = await Expense.create({
            businessId: req.businessId,
            amount,
            category,
            note,
            date: date ? new Date(date) : new Date(),
        });

        res.status(201).json(expense);
    } catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete an expense
// @route   DELETE /api/expenses/:id
// @access  Private (Requires Tenant)
export const deleteExpense = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const expense = await Expense.findOne({
            _id: req.params.id,
            businessId: req.businessId,
        });

        if (!expense) {
            res.status(404).json({ message: 'Expense not found' });
            return;
        }

        await expense.deleteOne();
        res.status(200).json({ message: 'Expense removed' });
    } catch (error) {
        console.error('Error deleting expense:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update an expense
// @route   PUT /api/expenses/:id
// @access  Private (Requires Tenant)
export const updateExpense = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const expense = await Expense.findOneAndUpdate(
            { _id: req.params.id, businessId: req.businessId },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!expense) {
            res.status(404).json({ message: 'Expense not found' });
            return;
        }

        res.status(200).json(expense);
    } catch (error) {
        console.error('Error updating expense:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
