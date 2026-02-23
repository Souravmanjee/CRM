import mongoose, { Schema, Document } from 'mongoose';

export interface ICashRegister extends Document {
    businessId: string;
    date: Date;
    particulars: string;
    amount?: number;
    transactionType: 'Cash In' | 'Cash Out';
    remark?: string;
    createdAt: Date;
    updatedAt: Date;
}

const cashRegisterSchema = new Schema<ICashRegister>({
    businessId: { type: String, required: true, index: true },
    date: { type: Date, required: true },
    particulars: { type: String, required: true }, // e.g. "Work Payment", "Staff Advance"
    amount: { type: Number, default: 0, min: 0 },
    transactionType: { type: String, enum: ['Cash In', 'Cash Out'], required: true },
    remark: { type: String, default: '' },
}, { timestamps: true });

export const CashRegister = mongoose.model<ICashRegister>('CashRegister', cashRegisterSchema);
