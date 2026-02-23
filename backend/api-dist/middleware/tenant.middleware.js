"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireTenant = void 0;
const requireTenant = (req, res, next) => {
    const businessId = req.headers['x-business-id'];
    if (!businessId) {
        res.status(400).json({ message: 'Bad Request - Missing x-business-id header' });
        return;
    }
    req.businessId = businessId;
    next();
};
exports.requireTenant = requireTenant;
