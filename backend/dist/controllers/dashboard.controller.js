"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardSummary = void 0;
const Transaction_1 = require("../models/Transaction");
const Expense_1 = require("../models/Expense");
const Product_1 = require("../models/Product");
const Customer_1 = require("../models/Customer");
// @desc    Get dashboard summary statistics
// @route   GET /api/dashboard/summary
// @access  Private (Requires Tenant)
const getDashboardSummary = async (req, res) => {
    try {
        const businessId = req.businessId;
        // 1. Total Outstanding (Sum of positive customer balances)
        const customers = await Customer_1.Customer.find({ businessId, balance: { $gt: 0 } });
        const totalOutstanding = customers.reduce((sum, c) => sum + c.balance, 0);
        // 2. Low Stock Alerts count
        const products = await Product_1.Product.find({ businessId });
        const lowStockCount = products.filter(p => p.stock <= p.lowStockThreshold).length;
        // 3. Total Expenses (Current Month)
        const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
        const expenses = await Expense_1.Expense.find({
            businessId,
            date: { $gte: startOfMonth }
        });
        const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
        // 4. Total Revenue (Transactions of type DEBIT in current month)
        const revenueTransactions = await Transaction_1.Transaction.find({
            businessId,
            type: 'debit',
            date: { $gte: startOfMonth }
        });
        const totalRevenue = revenueTransactions.reduce((sum, t) => sum + t.amount, 0);
        res.status(200).json({
            totalOutstanding,
            lowStockCount,
            totalExpenses,
            totalRevenue,
            profit: totalRevenue - totalExpenses
        });
    }
    catch (error) {
        console.error('Error fetching dashboard summary:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getDashboardSummary = getDashboardSummary;
