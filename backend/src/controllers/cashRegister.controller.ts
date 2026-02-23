import { Response } from 'express';
import { TenantRequest } from '../middleware/tenant.middleware';
import { CashRegister } from '../models/CashRegister';

export const getCashRegisters = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = await CashRegister.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const addCashRegister = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = new CashRegister({ ...req.body, businessId: req.businessId });
        await data.save();
        res.status(201).json(data);
    } catch (error: any) {
        res.status(400).json({ message: error.message || 'Error adding record' });
    }
};

export const updateCashRegister = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = await CashRegister.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!data) return Object.assign(res.status(404).json({ message: 'Not found' }));
        Object.assign(data, req.body);
        await data.save();
        res.status(200).json(data);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteCashRegister = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = await CashRegister.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!data) return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json({ message: 'Removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
