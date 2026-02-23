import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicleLog extends Document {
    businessId: string;
    type: 'diesel' | 'petrol';
    date: Date;
    vehicleName: string;
    agentName: string;
    pumpName: string;
    liter?: number;
    rate?: number;
    amount?: number;
    remark?: string;
    createdAt: Date;
    updatedAt: Date;
}

const vehicleLogSchema = new Schema<IVehicleLog>({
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

vehicleLogSchema.pre('save', function (this: any, next: any) {
    if ((this.liter || 0) < 0 || (this.rate || 0) < 0) {
        return next(new Error('Fields cannot be negative'));
    }

    this.amount = (this.liter || 0) * (this.rate || 0);
    next();
});

export const VehicleLog = mongoose.model<IVehicleLog>('VehicleLog', vehicleLogSchema);
