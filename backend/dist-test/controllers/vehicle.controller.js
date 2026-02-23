"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteVehicleLog = exports.updateVehicleLog = exports.addVehicleLog = exports.getVehicleLogs = void 0;
const VehicleLog_1 = require("../models/VehicleLog");
const getVehicleLogs = async (req, res) => {
    try {
        const filter = { businessId: req.businessId };
        if (req.query.type) {
            filter.type = req.query.type;
        }
        const logs = await VehicleLog_1.VehicleLog.find(filter).sort({ date: -1 });
        res.status(200).json(logs);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getVehicleLogs = getVehicleLogs;
const addVehicleLog = async (req, res) => {
    try {
        const log = new VehicleLog_1.VehicleLog({ ...req.body, businessId: req.businessId });
        await log.save();
        res.status(201).json(log);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error adding log' });
    }
};
exports.addVehicleLog = addVehicleLog;
const updateVehicleLog = async (req, res) => {
    try {
        const log = await VehicleLog_1.VehicleLog.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!log) {
            res.status(404).json({ message: 'Log not found' });
            return;
        }
        Object.assign(log, req.body);
        await log.save();
        res.status(200).json(log);
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Error updating log' });
    }
};
exports.updateVehicleLog = updateVehicleLog;
const deleteVehicleLog = async (req, res) => {
    try {
        const log = await VehicleLog_1.VehicleLog.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!log) {
            res.status(404).json({ message: 'Log not found' });
            return;
        }
        res.status(200).json({ message: 'Log removed' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteVehicleLog = deleteVehicleLog;
