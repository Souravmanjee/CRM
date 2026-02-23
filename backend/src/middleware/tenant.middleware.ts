import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';

export interface TenantRequest extends AuthRequest {
    businessId?: string;
}

export const requireTenant = (
    req: TenantRequest,
    res: Response,
    next: NextFunction
): void => {
    const businessId = req.headers['x-business-id'] as string;

    if (!businessId) {
        res.status(400).json({ message: 'Bad Request - Missing x-business-id header' });
        return;
    }

    req.businessId = businessId;
    next();
};
