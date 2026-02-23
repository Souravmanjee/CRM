"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLabour = exports.updateLabour = exports.addLabour = exports.getLabours = void 0;
const Labour_1 = require("../models/Labour");
const getLabours = async (req, res) => {
    try {
        const data = await Labour_1.Labour.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(data);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getLabours = getLabours;
const addLabour = async (req, res) => {
    try {
        const data = new Labour_1.Labour({ ...req.body, businessId: req.businessId });
        await data.save();
        res.status(201).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error adding record' });
    }
};
exports.addLabour = addLabour;
const updateLabour = async (req, res) => {
    try {
        const data = await Labour_1.Labour.findOneAndUpdate({ _id: req.params.id, businessId: req.businessId }, req.body, { new: true, runValidators: true });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.updateLabour = updateLabour;
const deleteLabour = async (req, res) => {
    try {
        const data = await Labour_1.Labour.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!data)
            return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json({ message: 'Removed' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteLabour = deleteLabour;
