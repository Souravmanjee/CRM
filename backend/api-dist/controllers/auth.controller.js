"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const Business_1 = require("../models/Business");
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-crm';
const register = async (req, res) => {
    try {
        const { email, password, displayName, businessName } = req.body;
        if (!email || !password || !displayName) {
            res.status(400).json({ message: 'All fields are required' });
            return;
        }
        const existingUser = await User_1.User.findOne({ email });
        if (existingUser) {
            res.status(400).json({ message: 'User already exists with this email' });
            return;
        }
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(password, salt);
        const user = new User_1.User({
            email,
            password: hashedPassword,
            displayName
        });
        await user.save();
        // Also create a default business for this new user so they can start immediately
        if (businessName) {
            const business = new Business_1.Business({
                name: businessName,
                ownerId: user._id.toString(),
            });
            await business.save();
        }
        const token = jsonwebtoken_1.default.sign({ uid: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '30d' });
        res.status(201).json({
            user: {
                uid: user._id.toString(),
                email: user.email,
                displayName: user.displayName
            },
            token
        });
    }
    catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Error creating user account' });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ message: 'Email and password are required' });
            return;
        }
        const user = await User_1.User.findOne({ email });
        if (!user) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.password || '');
        if (!isMatch) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }
        const token = jsonwebtoken_1.default.sign({ uid: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '30d' });
        res.status(200).json({
            user: {
                uid: user._id.toString(),
                email: user.email,
                displayName: user.displayName
            },
            token
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
};
exports.login = login;
