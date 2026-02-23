import mongoose, { Schema, Document } from 'mongoose';

export interface IExtraExpense extends Document {
    businessId: string;
    date: Date;
    expenseName: string;
    amount?: number;
    remark?: string;
    createdAt: Date;
    updatedAt: Date;
}

const extraExpenseSchema = new Schema<IExtraExpense>({
    businessId: { type: String, required: true, index: true },
    date: { type: Date, required: true },
    expenseName: { type: String, required: true },
    amount: { type: Number, default: 0, min: 0 },
    remark: { type: String, default: '' },
}, { timestamps: true });

export const ExtraExpense = mongoose.model<IExtraExpense>('ExtraExpense', extraExpenseSchema);
