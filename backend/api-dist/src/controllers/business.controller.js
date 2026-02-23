"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBusiness = exports.updateBusiness = exports.createBusiness = exports.getBusinessById = exports.getBusinesses = void 0;
const Business_1 = require("../models/Business");
// @desc    Get all businesses for the logged in user
// @route   GET /api/businesses
// @access  Private
const getBusinesses = async (req, res) => {
    try {
        const businesses = await Business_1.Business.find({ ownerId: req.user?.uid }).sort({ createdAt: -1 });
        res.status(200).json(businesses);
    }
    catch (error) {
        console.error('Error fetching businesses:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getBusinesses = getBusinesses;
// @desc    Get single business
// @route   GET /api/businesses/:id
// @access  Private
const getBusinessById = async (req, res) => {
    try {
        const business = await Business_1.Business.findOne({
            _id: req.params.id,
            ownerId: req.user?.uid,
        });
        if (!business) {
            res.status(404).json({ message: 'Business not found' });
            return;
        }
        res.status(200).json(business);
    }
    catch (error) {
        console.error('Error fetching business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getBusinessById = getBusinessById;
// @desc    Create a business
// @route   POST /api/businesses
// @access  Private
const createBusiness = async (req, res) => {
    try {
        const { name, businessType, phone, email, address, logo, themeColor } = req.body;
        if (!name) {
            res.status(400).json({ message: 'Business name is required' });
            return;
        }
        const business = await Business_1.Business.create({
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
    }
    catch (error) {
        console.error('Error creating business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.createBusiness = createBusiness;
// @desc    Update a business
// @route   PUT /api/businesses/:id
// @access  Private
const updateBusiness = async (req, res) => {
    try {
        const { name, businessType, phone, email, address, logo, themeColor } = req.body;
        let business = await Business_1.Business.findOne({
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
    }
    catch (error) {
        console.error('Error updating business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.updateBusiness = updateBusiness;
// @desc    Delete a business
// @route   DELETE /api/businesses/:id
// @access  Private
const deleteBusiness = async (req, res) => {
    try {
        const business = await Business_1.Business.findOne({
            _id: req.params.id,
            ownerId: req.user?.uid,
        });
        if (!business) {
            res.status(404).json({ message: 'Business not found' });
            return;
        }
        await business.deleteOne();
        res.status(200).json({ message: 'Business removed' });
    }
    catch (error) {
        console.error('Error deleting business:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteBusiness = deleteBusiness;
