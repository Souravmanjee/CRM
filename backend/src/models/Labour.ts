import mongoose, { Schema, Document } from 'mongoose';

export interface ILabour extends Document {
    businessId: string;
    date: Date;
    staffName: string;
    amount?: number;
    remark?: string;
    createdAt: Date;
    updatedAt: Date;
}

const labourSchema = new Schema<ILabour>({
    businessId: { type: String, required: true, index: true },
    date: { type: Date, required: true },
    staffName: { type: String, required: true },
    amount: { type: Number, default: 0, min: 0 },
    remark: { type: String, default: '' },
}, { timestamps: true });

export const Labour = mongoose.model<ILabour>('Labour', labourSchema);
