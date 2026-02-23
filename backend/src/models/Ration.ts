import mongoose, { Schema, Document } from 'mongoose';

export interface IRation extends Document {
    businessId: string;
    date: Date;
    name: string;
    amount?: number;
    remark?: string;
    createdAt: Date;
    updatedAt: Date;
}

const rationSchema = new Schema<IRation>({
    businessId: { type: String, required: true, index: true },
    date: { type: Date, required: true },
    name: { type: String, required: true },
    amount: { type: Number, default: 0, min: 0 },
    remark: { type: String, default: '' },
}, { timestamps: true });

export const Ration = mongoose.model<IRation>('Ration', rationSchema);
