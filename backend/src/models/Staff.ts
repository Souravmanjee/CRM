import mongoose, { Schema, Document } from 'mongoose';

export interface IStaff extends Document {
    businessId: string;
    present: boolean;
    employeeName: string;
    designation: string;
    joiningDate: Date;
    mobileNumber: string;
    address?: string;
    leaveDate?: Date;
    workingDays?: number;
    holidays?: number;
    totalDaysWorked?: number;
    monthlySalary?: number;
    perDaySalary?: number;
    totalSalary?: number;
    advancePaid?: number;
    dueAmount?: number;
    createdAt: Date;
    updatedAt: Date;
}

const staffSchema = new Schema<IStaff>({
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

staffSchema.pre('save', function (this: any, next: any) {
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

export const Staff = mongoose.model<IStaff>('Staff', staffSchema);
