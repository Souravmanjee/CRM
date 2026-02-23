import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-crm';

export interface AuthRequest extends Request {
    user?: {
        uid: string;
        email?: string;
    };
}

export const requireAuth = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ message: 'Unauthorized - No token provided' });
        return;
    }

    const token = authHeader.split(' ')[1];

    // --- DEV MODE BYPASS ---
    if (process.env.NODE_ENV === 'development' && token === 'dev-token-123') {
        req.user = {
            uid: 'test-admin-123',
            email: 'admin@example.com',
        };
        next();
        return;
    }
    // -----------------------

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as any;
        req.user = {
            uid: decoded.uid,
            email: decoded.email,
        };
        next();
    } catch (err: any) {
        console.error('Error verifying token:', err);
        res.status(401).json({ message: 'Unauthorized - Invalid or expired token' });
    }
};
