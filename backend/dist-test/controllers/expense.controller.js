"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateExpense = exports.deleteExpense = exports.addExpense = exports.getExpenses = void 0;
const Expense_1 = require("../models/Expense");
// @desc    Get all expenses for a business
// @route   GET /api/expenses
// @access  Private (Requires Tenant)
const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense_1.Expense.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(expenses);
    }
    catch (error) {
        console.error('Error fetching expenses:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getExpenses = getExpenses;
// @desc    Add an expense
// @route   POST /api/expenses
// @access  Private (Requires Tenant)
const addExpense = async (req, res) => {
    try {
        const { amount, category, note, date } = req.body;
        if (!amount || !category) {
            res.status(400).json({ message: 'Amount and category are required' });
            return;
        }
        const expense = await Expense_1.Expense.create({
            businessId: req.businessId,
            amount,
            category,
            note,
            date: date ? new Date(date) : new Date(),
        });
        res.status(201).json(expense);
    }
    catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.addExpense = addExpense;
// @desc    Delete an expense
// @route   DELETE /api/expenses/:id
// @access  Private (Requires Tenant)
const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense_1.Expense.findOne({
            _id: req.params.id,
            businessId: req.businessId,
        });
        if (!expense) {
            res.status(404).json({ message: 'Expense not found' });
            return;
        }
        await expense.deleteOne();
        res.status(200).json({ message: 'Expense removed' });
    }
    catch (error) {
        console.error('Error deleting expense:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteExpense = deleteExpense;
// @desc    Update an expense
// @route   PUT /api/expenses/:id
// @access  Private (Requires Tenant)
const updateExpense = async (req, res) => {
    try {
        const expense = await Expense_1.Expense.findOneAndUpdate({ _id: req.params.id, businessId: req.businessId }, { $set: req.body }, { new: true, runValidators: true });
        if (!expense) {
            res.status(404).json({ message: 'Expense not found' });
            return;
        }
        res.status(200).json(expense);
    }
    catch (error) {
        console.error('Error updating expense:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.updateExpense = updateExpense;
