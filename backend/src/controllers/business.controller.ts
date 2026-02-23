import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { Business } from '../models/Business';

// @desc    Get all businesses for the logged in user
// @route   GET /api/businesses
// @access  Private
export const getBusinesses = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const businesses = await Business.find({ ownerId: req.user?.uid }).sort({ createdAt: -1 });
        res.status(200).json(businesses);
    } catch (error) {
        console.error('Error fetching businesses:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get single business
// @route   GET /api/businesses/:id
// @access  Private
export const getBusinessById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const business = await Business.findOne({
            _id: req.params.id,
            ownerId: req.user?.uid,
        });

        if (!business) {
            res.status(404).json({ message: 'Business not found' });
            return;
        }

        res.status(200).json(business);
    } catch (error) {
        console.error('Error fetching business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a business
// @route   POST /api/businesses
// @access  Private
export const createBusiness = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, businessType, phone, email, address, logo, themeColor } = req.body;

        if (!name) {
            res.status(400).json({ message: 'Business name is required' });
            return;
        }

        const business = await Business.create({
            ownerId: req.user?.uid,
            name,
            businessType,
            phone,
            email,
            address,
            logo,
            themeColor,
        });

        res.status(201).json(business);
    } catch (error) {
        console.error('Error creating business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update a business
// @route   PUT /api/businesses/:id
// @access  Private
export const updateBusiness = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, businessType, phone, email, address, logo, themeColor } = req.body;

        let business = await Business.findOne({
            _id: req.params.id,
            ownerId: req.user?.uid,
        });

        if (!business) {
            res.status(404).json({ message: 'Business not found' });
            return;
        }

        business.name = name || business.name;
        business.businessType = businessType !== undefined ? businessType : business.businessType;
        business.phone = phone !== undefined ? phone : business.phone;
        business.email = email !== undefined ? email : business.email;
        business.address = address !== undefined ? address : business.address;
        business.logo = logo !== undefined ? logo : business.logo;
        business.themeColor = themeColor || business.themeColor;

        const updatedBusiness = await business.save();
        res.status(200).json(updatedBusiness);
    } catch (error) {
        console.error('Error updating business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete a business
// @route   DELETE /api/businesses/:id
// @access  Private
export const deleteBusiness = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const business = await Business.findOne({
            _id: req.params.id,
            ownerId: req.user?.uid,
        });

        if (!business) {
            res.status(404).json({ message: 'Business not found' });
            return;
        }

        await business.deleteOne();
        res.status(200).json({ message: 'Business removed' });
    } catch (error) {
        console.error('Error deleting business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
