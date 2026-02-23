import mongoose, { Document, Schema } from 'mongoose';

export enum EmployeeRole {
    ADMIN = 'admin',
    STAFF = 'staff',
}

export interface IEmployee extends Document {
    businessId: mongoose.Types.ObjectId;
    name: string;
    role: EmployeeRole;
    phone?: string;
    salary: number;
    joinedDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

const employeeSchema = new Schema<IEmployee>(
    {
        businessId: {
            type: Schema.Types.ObjectId,
            ref: 'Business',
            required: true,
            index: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        role: {
            type: String,
            enum: Object.values(EmployeeRole),
            default: EmployeeRole.STAFF,
        },
        phone: {
            type: String,
            trim: true,
        },
        salary: {
            type: Number,
            required: true,
            min: 0,
        },
        joinedDate: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

export const Employee = mongoose.model<IEmployee>('Employee', employeeSchema);
