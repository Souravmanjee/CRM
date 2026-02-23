import { Response } from 'express';
import { TenantRequest } from '../middleware/tenant.middleware';
import { Work } from '../models/Work';

export const getWorks = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const works = await Work.find({ businessId: req.businessId }).sort({ date: -1 });
        res.status(200).json(works);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const addWork = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const work = new Work({ ...req.body, businessId: req.businessId });
        await work.save();
        res.status(201).json(work);
    } catch (error: any) {
        res.status(400).json({ message: error.message || 'Error adding work' });
    }
};

export const updateWork = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const work = await Work.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!work) {
            res.status(404).json({ message: 'Work not found' });
            return;
        }
        Object.assign(work, req.body);
        await work.save(); // using .save() to trigger pre-save hooks
        res.status(200).json(work);
    } catch (error: any) {
        res.status(400).json({ message: error.message || 'Error updating work' });
    }
};

export const deleteWork = async (req: TenantRequest, res: Response): Promise<void> => {
    try {
        const work = await Work.findOneAndDelete({ _id: req.params.id, businessId: req.businessId });
        if (!work) {
            res.status(404).json({ message: 'Work not found' });
            return;
        }
        res.status(200).json({ message: 'Work removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
