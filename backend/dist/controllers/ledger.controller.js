"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTransaction = exports.updateTransaction = exports.deleteCustomer = exports.updateCustomer = exports.createTransaction = exports.createCustomer = exports.getCustomerById = exports.getCustomers = void 0;
const Customer_1 = require("../models/Customer");
const Transaction_1 = require("../models/Transaction");
const mongoose_1 = __importDefault(require("mongoose"));
// @desc    Get all customers for a business
// @route   GET /api/customers
// @access  Private (Requires Tenant)
const getCustomers = async (req, res) => {
    try {
        const customers = await Customer_1.Customer.find({ businessId: req.businessId }).sort({ name: 1 });
        res.status(200).json(customers);
    }
    catch (error) {
        console.error('Error fetching customers:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getCustomers = getCustomers;
// @desc    Get single customer and their transactions
// @route   GET /api/customers/:id
// @access  Private (Requires Tenant)
const getCustomerById = async (req, res) => {
    try {
        const customer = await Customer_1.Customer.findOne({
            _id: req.params.id,
            businessId: req.businessId,
        });
        if (!customer) {
            res.status(404).json({ message: 'Customer not found' });
            return;
        }
        const transactions = await Transaction_1.Transaction.find({
            customerId: customer._id,
            businessId: req.businessId,
        }).sort({ date: -1 });
        res.status(200).json({ customer, transactions });
    }
    catch (error) {
        console.error('Error fetching customer:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getCustomerById = getCustomerById;
// @desc    Create a customer
// @route   POST /api/customers
// @access  Private (Requires Tenant)
const createCustomer = async (req, res) => {
    try {
        const { name, phone, address, balance } = req.body;
        if (!name) {
            res.status(400).json({ message: 'Customer name is required' });
            return;
        }
        const customer = await Customer_1.Customer.create({
            businessId: req.businessId,
            name,
            phone,
            address,
            balance: balance || 0,
        });
        res.status(201).json(customer);
    }
    catch (error) {
        console.error('Error creating customer:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.createCustomer = createCustomer;
// @desc    Create a transaction
// @route   POST /api/customers/:id/transactions
// @access  Private (Requires Tenant)
const createTransaction = async (req, res) => {
    const session = await mongoose_1.default.startSession();
    session.startTransaction();
    try {
        const customerId = req.params.id;
        let { type, amount, note, date } = req.body;
        // Map 'PAYMENT' from frontend to 'DEBIT' and ensure uppercase
        if (type === 'PAYMENT')
            type = 'DEBIT';
        const finalType = type?.toUpperCase();
        const customer = await Customer_1.Customer.findOne({ _id: customerId, businessId: req.businessId }).session(session);
        if (!customer) {
            await session.abortTransaction();
            session.endSession();
            res.status(404).json({ message: 'Customer not found' });
            return;
        }
        const transaction = await Transaction_1.Transaction.create([{
                businessId: req.businessId,
                customerId,
                type: finalType,
                amount,
                note,
                date: date ? new Date(date) : new Date(),
            }], { session });
        // Customer balance gets updated via the pre-save hook in Transaction model
        // But since it's a hook we rely on it running inside the session
        await session.commitTransaction();
        session.endSession();
        res.status(201).json(transaction[0]);
    }
    catch (error) {
        await session.abortTransaction();
        session.endSession();
        console.error('Error creating transaction:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.createTransaction = createTransaction;
// @desc    Update a customer
// @route   PUT /api/customers/:id
// @access  Private (Requires Tenant)
const updateCustomer = async (req, res) => {
    try {
        const customer = await Customer_1.Customer.findOneAndUpdate({ _id: req.params.id, businessId: req.businessId }, { $set: req.body }, { new: true, runValidators: true });
        if (!customer) {
            res.status(404).json({ message: 'Customer not found' });
            return;
        }
        res.status(200).json(customer);
    }
    catch (error) {
        console.error('Error updating customer:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.updateCustomer = updateCustomer;
// @desc    Delete a customer
// @route   DELETE /api/customers/:id
// @access  Private (Requires Tenant)
const deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer_1.Customer.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!customer) {
            res.status(404).json({ message: 'Customer not found' });
            return;
        }
        // Delete all transactions associated with this customer
        await Transaction_1.Transaction.deleteMany({ customerId: customer._id });
        await customer.deleteOne();
        res.status(200).json({ message: 'Customer and associated transactions removed' });
    }
    catch (error) {
        console.error('Error deleting customer:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteCustomer = deleteCustomer;
// @desc    Update a transaction
// @route   PUT /api/customers/:customerId/transactions/:id
// @access  Private (Requires Tenant)
const updateTransaction = async (req, res) => {
    const session = await mongoose_1.default.startSession();
    session.startTransaction();
    try {
        const { id } = req.params;
        const { amount, type, note, date } = req.body;
        const oldTransaction = await Transaction_1.Transaction.findOne({ _id: id, businessId: req.businessId }).session(session);
        if (!oldTransaction) {
            await session.abortTransaction();
            session.endSession();
            res.status(404).json({ message: 'Transaction not found' });
            return;
        }
        // 1. Reverse old effect on balance
        const reverseAmount = oldTransaction.type === 'CREDIT' ? -oldTransaction.amount : oldTransaction.amount;
        await Customer_1.Customer.findByIdAndUpdate(oldTransaction.customerId, { $inc: { balance: reverseAmount } }).session(session);
        // 2. Update transaction
        oldTransaction.amount = amount ?? oldTransaction.amount;
        oldTransaction.type = type ?? oldTransaction.type;
        oldTransaction.note = note ?? oldTransaction.note;
        oldTransaction.date = date ? new Date(date) : oldTransaction.date;
        await oldTransaction.save({ session });
        // 3. Apply new effect (handled by post-save hook? NO, hooks don't always track changes well in sessions, better to be explicit here)
        const newAmount = oldTransaction.type === 'CREDIT' ? oldTransaction.amount : -oldTransaction.amount;
        await Customer_1.Customer.findByIdAndUpdate(oldTransaction.customerId, { $inc: { balance: newAmount } }).session(session);
        await session.commitTransaction();
        session.endSession();
        res.status(200).json(oldTransaction);
    }
    catch (error) {
        await session.abortTransaction();
        session.endSession();
        console.error('Error updating transaction:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.updateTransaction = updateTransaction;
// @desc    Delete a transaction
// @route   DELETE /api/customers/:customerId/transactions/:id
// @access  Private (Requires Tenant)
const deleteTransaction = async (req, res) => {
    const session = await mongoose_1.default.startSession();
    session.startTransaction();
    try {
        const { id } = req.params;
        const transaction = await Transaction_1.Transaction.findOne({ _id: id, businessId: req.businessId }).session(session);
        if (!transaction) {
            await session.abortTransaction();
            session.endSession();
            res.status(404).json({ message: 'Transaction not found' });
            return;
        }
        // Reverse effects on customer balance
        const reverseAmount = transaction.type === 'CREDIT' ? -transaction.amount : transaction.amount;
        await Customer_1.Customer.findByIdAndUpdate(transaction.customerId, { $inc: { balance: reverseAmount } }).session(session);
        await transaction.deleteOne({ session });
        await session.commitTransaction();
        session.endSession();
        res.status(200).json({ message: 'Transaction removed' });
    }
    catch (error) {
        await session.abortTransaction();
        session.endSession();
        console.error('Error deleting transaction:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteTransaction = deleteTransaction;
