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
exports.VehicleLog = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const vehicleLogSchema = new mongoose_1.Schema({
    businessId: { type: String, required: true, index: true },
    type: { type: String, enum: ['diesel', 'petrol'], required: true },
    date: { type: Date, required: true },
    vehicleName: { type: String, required: true },
    agentName: { type: String, required: true },
    pumpName: { type: String, required: true },
    liter: { type: Number, default: 0, min: 0 },
    rate: { type: Number, default: 0, min: 0 },
    remark: { type: String, default: '' },
    // Auto-calculated
    amount: { type: Number, default: 0 },
}, { timestamps: true });
vehicleLogSchema.pre('save', function (next) {
    if ((this.liter || 0) < 0 || (this.rate || 0) < 0) {
        return next(new Error('Fields cannot be negative'));
    }
    this.amount = (this.liter || 0) * (this.rate || 0);
    next();
});
exports.VehicleLog = mongoose_1.default.model('VehicleLog', vehicleLogSchema);
