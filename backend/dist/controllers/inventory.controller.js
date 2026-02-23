"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.updateStock = exports.addProduct = exports.getProducts = void 0;
const Product_1 = require("../models/Product");
// @desc    Get all products for a business
// @route   GET /api/inventory
// @access  Private (Requires Tenant)
const getProducts = async (req, res) => {
    try {
        const products = await Product_1.Product.find({ businessId: req.businessId }).sort({ name: 1 });
        res.status(200).json(products);
    }
    catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getProducts = getProducts;
// @desc    Add a product
// @route   POST /api/inventory
// @access  Private (Requires Tenant)
const addProduct = async (req, res) => {
    try {
        const { name, category, purchasePrice, sellingPrice, stock, lowStockThreshold } = req.body;
        if (!name || purchasePrice === undefined || sellingPrice === undefined) {
            res.status(400).json({ message: 'Name, purchase price, and selling price are required' });
            return;
        }
        const product = await Product_1.Product.create({
            businessId: req.businessId,
            name,
            category,
            purchasePrice,
            sellingPrice,
            stock: stock || 0,
            lowStockThreshold: lowStockThreshold || 5,
        });
        res.status(201).json(product);
    }
    catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.addProduct = addProduct;
// @desc    Update product stock
// @route   PATCH /api/inventory/:id/stock
// @access  Private (Requires Tenant)
const updateStock = async (req, res) => {
    try {
        const { quantity, type } = req.body; // type: 'add' or 'remove' or 'set'
        let product = await Product_1.Product.findOne({
            _id: req.params.id,
            businessId: req.businessId,
        });
        if (!product) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }
        if (type === 'add') {
            product.stock += quantity;
        }
        else if (type === 'remove') {
            product.stock -= quantity;
        }
        else if (type === 'set') {
            product.stock = quantity;
        }
        else {
            res.status(400).json({ message: "Invalid update type. Use 'add', 'remove', or 'set'." });
            return;
        }
        const updatedProduct = await product.save();
        res.status(200).json(updatedProduct);
    }
    catch (error) {
        console.error('Error updating stock:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.updateStock = updateStock;
// @desc    Update a product details
// @route   PUT /api/inventory/:id
// @access  Private (Requires Tenant)
const updateProduct = async (req, res) => {
    try {
        let product = await Product_1.Product.findOne({
            _id: req.params.id,
            businessId: req.businessId,
        });
        if (!product) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }
        const updatedProduct = await Product_1.Product.findByIdAndUpdate(req.params.id, { ...req.body }, { new: true, runValidators: true });
        res.status(200).json(updatedProduct);
    }
    catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.updateProduct = updateProduct;
// @desc    Delete a product
// @route   DELETE /api/inventory/:id
// @access  Private (Requires Tenant)
const deleteProduct = async (req, res) => {
    try {
        const product = await Product_1.Product.findOneAndDelete({
            _id: req.params.id,
            businessId: req.businessId,
        });
        if (!product) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }
        res.status(200).json({ message: 'Product removed' });
    }
    catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteProduct = deleteProduct;
