"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExtraExpense = exports.updateExtraExpense = exports.addExtraExpense = exports.getExtraExpenses = void 0;
const ExtraExpense_1 = require("../models/ExtraExpense");
const getExtraExpenses = async (req, res) => {
    try {
        const data = await ExtraExpense_1.ExtraExpense.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(data);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getExtraExpenses = getExtraExpenses;
const addExtraExpense = async (req, res) => {
    try {
        const data = new ExtraExpense_1.ExtraExpense({ ...req.body, businessId: req.businessId });
        await data.save();
        res.status(201).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error adding record' });
    }
};
exports.addExtraExpense = addExtraExpense;
const updateExtraExpense = async (req, res) => {
    try {
        const data = await ExtraExpense_1.ExtraExpense.findOneAndUpdate({ _id: req.params.id, businessId: req.businessId }, req.body, { new: true, runValidators: true });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.updateExtraExpense = updateExtraExpense;
const deleteExtraExpense = async (req, res) => {
    try {
        const data = await ExtraExpense_1.ExtraExpense.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json({ message: 'Removed' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteExtraExpense = deleteExtraExpense;
