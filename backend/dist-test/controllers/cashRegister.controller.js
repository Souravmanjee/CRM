"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCashRegister = exports.updateCashRegister = exports.addCashRegister = exports.getCashRegisters = void 0;
const CashRegister_1 = require("../models/CashRegister");
const getCashRegisters = async (req, res) => {
    try {
        const data = await CashRegister_1.CashRegister.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(data);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getCashRegisters = getCashRegisters;
const addCashRegister = async (req, res) => {
    try {
        const data = new CashRegister_1.CashRegister({ ...req.body, businessId: req.businessId });
        await data.save();
        res.status(201).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error adding record' });
    }
};
exports.addCashRegister = addCashRegister;
const updateCashRegister = async (req, res) => {
    try {
        const data = await CashRegister_1.CashRegister.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        Object.assign(data, req.body);
        await data.save();
        res.status(200).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.updateCashRegister = updateCashRegister;
const deleteCashRegister = async (req, res) => {
    try {
        const data = await CashRegister_1.CashRegister.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json({ message: 'Removed' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteCashRegister = deleteCashRegister;
