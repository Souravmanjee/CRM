import { Response } from 'express';
import { TenantRequest } from '../middleware/tenant.middleware';
import { VehicleLog } from '../models/VehicleLog';

export const getVehicleLogs = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const filter: any = { businessId: req.businessId };
        if (req.query.type) {
            filter.type = req.query.type;
        }
        const logs = await VehicleLog.find(filter).sort({ date: -1 });
        res.status(200).json(logs);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const addVehicleLog = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const log = new VehicleLog({ ...req.body, businessId: req.businessId });
        await log.save();
        res.status(201).json(log);
    } catch (error: any) {
        res.status(400).json({ message: error.message || 'Error adding log' });
    }
};

export const updateVehicleLog = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const log = await VehicleLog.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!log) {
            res.status(404).json({ message: 'Log not found' });
            return;
        }
        Object.assign(log, req.body);
        await log.save();
        res.status(200).json(log);
    } catch (error: any) {
        res.status(400).json({ message: error.message || 'Error updating log' });
    }
};

export const deleteVehicleLog = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const log = await VehicleLog.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!log) {
            res.status(404).json({ message: 'Log not found' });
            return;
        }
        res.status(200).json({ message: 'Log removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
