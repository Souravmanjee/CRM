"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRation = exports.updateRation = exports.addRation = exports.getRations = void 0;
const Ration_1 = require("../models/Ration");
const getRations = async (req, res) => {
    try {
        const data = await Ration_1.Ration.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(data);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getRations = getRations;
const addRation = async (req, res) => {
    try {
        const data = new Ration_1.Ration({ ...req.body, businessId: req.businessId });
        await data.save();
        res.status(201).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error adding record' });
    }
};
exports.addRation = addRation;
const updateRation = async (req, res) => {
    try {
        const data = await Ration_1.Ration.findOneAndUpdate({ _id: req.params.id, businessId: req.businessId }, req.body, { new: true, runValidators: true });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.updateRation = updateRation;
const deleteRation = async (req, res) => {
    try {
        const data = await Ration_1.Ration.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json({ message: 'Removed' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteRation = deleteRation;
