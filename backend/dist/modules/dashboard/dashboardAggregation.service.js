"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardAggregationService = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dashboardMetadata_service_1 = require("./dashboardMetadata.service");
class DashboardAggregationService {
    static async calculateDashboardValue(businessId, moduleType, targetColumn, operationType, splitByColumn) {
        const model = dashboardMetadata_service_1.DashboardMetadataService.getModelByModuleType(moduleType);
        if (!model)
            throw new Error('Invalid module type');
        const pipeline = [
            { $match: { businessId: new mongoose_1.default.Types.ObjectId(businessId) } }
        ];
        const opMap = {
            'SUM': '$sum',
            'AVG': '$avg'
        };
        const mongoOp = opMap[operationType] || '$sum';
        if (!splitByColumn) {
            if (operationType === 'COUNT') {
                pipeline.push({ $count: 'value' });
            }
            else {
                pipeline.push({
                    $group: {
                        _id: null,
                        value: { [mongoOp]: `$${targetColumn}` }
                    }
                });
            }
        }
        else {
            // With Split
            if (operationType === 'COUNT') {
                pipeline.push({
                    $group: {
                        _id: `$${splitByColumn}`,
                        value: { $sum: 1 }
                    }
                });
            }
            else {
                pipeline.push({
                    $group: {
                        _id: `$${splitByColumn}`,
                        value: { [mongoOp]: `$${targetColumn}` }
                    }
                });
            }
            pipeline.push({ $sort: { value: -1 } });
        }
        const rawResults = await model.aggregate(pipeline);
        if (!splitByColumn) {
            const totalValue = rawResults[0]?.value || 0;
            return { totalValue };
        }
        else {
            const breakdown = rawResults.map(r => ({
                label: r._id?.toString() || 'Unknown',
                value: r.value || 0
            }));
            const totalValue = breakdown.reduce((acc, curr) => acc + curr.value, 0);
            return { totalValue, breakdown };
        }
    }
}
exports.DashboardAggregationService = DashboardAggregationService;
