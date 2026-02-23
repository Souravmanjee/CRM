"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Staff = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const staffSchema = new mongoose_1.Schema({
    businessId: { type: String, required: true, index: true },
    present: { type: Boolean, default: true },
    employeeName: { type: String, required: true },
    designation: { type: String, required: true },
    joiningDate: { type: Date, required: true },
    mobileNumber: { type: String, required: true },
    address: { type: String, default: '' },
    leaveDate: { type: Date },
    workingDays: { type: Number, min: 0, default: 0 },
    holidays: { type: Number, min: 0, default: 0 },
    totalDaysWorked: { type: Number, min: 0, default: 0 },
    monthlySalary: { type: Number, min: 0, default: 0 },
    advancePaid: { type: Number, min: 0, default: 0 },
    // Auto-calculated fields
    perDaySalary: { type: Number, default: 0 },
    totalSalary: { type: Number, default: 0 },
    dueAmount: { type: Number, default: 0 },
}, { timestamps: true });
staffSchema.pre('save', function (next) {
    if ((this.monthlySalary || 0) < 0 || (this.workingDays || 0) < 0 || (this.holidays || 0) < 0 || (this.totalDaysWorked || 0) < 0 || (this.advancePaid || 0) < 0) {
        return next(new Error('Numeric values cannot be negative'));
    }
    // Assume 30 days in a month for per-day calculation, or if totalDaysWorked is provided just compute based on it.
    // However, CRM often uses perDaySalary = monthlySalary / 30.
    this.perDaySalary = (this.monthlySalary || 0) / 30;
    // totalSalary = perDaySalary * totalDaysWorked
    this.totalSalary = this.perDaySalary * (this.totalDaysWorked || 0);
    // dueAmount = totalSalary - advancePaid
    this.dueAmount = Math.max(0, this.totalSalary - (this.advancePaid || 0));
    next();
});
exports.Staff = mongoose_1.default.model('Staff', staffSchema);
