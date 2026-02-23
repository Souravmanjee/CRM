import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { Business } from '../models/Business';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-crm';

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password, displayName, businessName } = req.body;

        if (!email || !password || !displayName) {
            res.status(400).json({ message: 'All fields are required' });
            return;
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            res.status(400).json({ message: 'User already exists with this email' });
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({
            email,
            password: hashedPassword,
            displayName
        });

        await user.save();

        // Also create a default business for this new user so they can start immediately
        if (businessName) {
            const business = new Business({
                name: businessName,
                ownerId: user._id.toString(),
            });
            await business.save();
        }

        const token = jwt.sign({ uid: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '30d' });

        res.status(201).json({
            user: {
                uid: user._id.toString(),
                email: user.email,
                displayName: user.displayName
            },
            token
        });
    } catch (error: any) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Error creating user account' });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({ message: 'Email and password are required' });
            return;
        }

        const user = await User.findOne({ email });
        if (!user) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        const isMatch = await bcrypt.compare(password, user.password || '');
        if (!isMatch) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        const token = jwt.sign({ uid: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '30d' });

        res.status(200).json({
            user: {
                uid: user._id.toString(),
                email: user.email,
                displayName: user.displayName
            },
            token
        });
    } catch (error: any) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
};
