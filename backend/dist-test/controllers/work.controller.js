"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteWork = exports.updateWork = exports.addWork = exports.getWorks = void 0;
const Work_1 = require("../models/Work");
const getWorks = async (req, res) => {
    try {
        const works = await Work_1.Work.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(works);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getWorks = getWorks;
const addWork = async (req, res) => {
    try {
        const work = new Work_1.Work({ ...req.body, businessId: req.businessId });
        await work.save();
        res.status(201).json(work);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error adding work' });
    }
};
exports.addWork = addWork;
const updateWork = async (req, res) => {
    try {
        const work = await Work_1.Work.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!work) {
            res.status(404).json({ message: 'Work not found' });
            return;
        }
        Object.assign(work, req.body);
        await work.save(); // using .save() to trigger pre-save hooks
        res.status(200).json(work);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error updating work' });
    }
};
exports.updateWork = updateWork;
const deleteWork = async (req, res) => {
    try {
        const work = await Work_1.Work.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!work) {
            res.status(404).json({ message: 'Work not found' });
            return;
        }
        res.status(200).json({ message: 'Work removed' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteWork = deleteWork;
