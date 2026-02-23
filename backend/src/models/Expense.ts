import mongoose, { Document, Schema } from 'mongoose';

export interface IExpense extends Document {
    businessId: mongoose.Types.ObjectId;
    amount: number;
    category: string;
    note?: string;
    date: Date;
    createdAt: Date;
    updatedAt: Date;
}

const expenseSchema = new Schema<IExpense>(
    {
        businessId: {
            type: Schema.Types.ObjectId,
            ref: 'Business',
            required: true,
            index: true,
        },
        amount: {
            type: Number,
            required: true,
            min: 0,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        note: {
            type: String,
        },
        date: {
            type: Date,
            required: true,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

export const Expense = mongoose.model<IExpense>('Expense', expenseSchema);
