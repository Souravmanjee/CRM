import { Response } from 'express';
import { TenantRequest } from '../middleware/tenant.middleware';
import { ExtraExpense } from '../models/ExtraExpense';

export const getExtraExpenses = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = await ExtraExpense.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const addExtraExpense = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = new ExtraExpense({ ...req.body, businessId: req.businessId });
        await data.save();
        res.status(201).json(data);
    } catch (error: any) {
        res.status(400).json({ message: error.message || 'Error adding record' });
    }
};

export const updateExtraExpense = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = await ExtraExpense.findOneAndUpdate(
            { _id: req.params.id, businessId: req.businessId },
            req.body,
            { new: true, runValidators: true }
        );
        if (!data) return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json(data);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteExtraExpense = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const data = await ExtraExpense.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!data) return Object.assign(res.status(404).json({ message: 'Not found' }));
        res.status(200).json({ message: 'Removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
