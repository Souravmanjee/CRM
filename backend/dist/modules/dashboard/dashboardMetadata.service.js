"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardMetadataService = void 0;
const Transaction_1 = require("../../models/Transaction");
const Product_1 = require("../../models/Product");
const Expense_1 = require("../../models/Expense");
const Employee_1 = require("../../models/Employee");
class DashboardMetadataService {
    static getModelByModuleType(moduleType) {
        switch (moduleType) {
            case 'ledger': return Transaction_1.Transaction;
            case 'inventory': return Product_1.Product;
            case 'expense': return Expense_1.Expense;
            case 'staff': return Employee_1.Employee;
            default: return null;
        }
    }
    static getFieldsForModule(moduleType) {
        const model = this.getModelByModuleType(moduleType);
        if (!model)
            return [];
        const schema = model.schema;
        const fields = [];
        schema.eachPath((path, schemaType) => {
            // Exclude internal fields
            if (path === '_id' || path === 'businessId' || path === '__v' || path.includes('.'))
                return;
            const type = schemaType.instance?.toLowerCase() || 'string';
            const isNumeric = type === 'number';
            fields.push({
                name: path,
                type,
                isNumeric
            });
        });
        return fields;
    }
}
exports.DashboardMetadataService = DashboardMetadataService;
