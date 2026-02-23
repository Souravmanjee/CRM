import mongoose, { Document, Schema } from 'mongoose';

export enum AttendanceStatus {
    PRESENT = 'present',
    ABSENT = 'absent',
    HALF_DAY = 'half_day',
    LATE = 'late',
}

export interface IAttendance extends Document {
    businessId: mongoose.Types.ObjectId;
    employeeId: mongoose.Types.ObjectId;
    date: Date;
    status: AttendanceStatus;
    note?: string;
    createdAt: Date;
    updatedAt: Date;
}

const attendanceSchema = new Schema<IAttendance>(
    {
        businessId: {
            type: Schema.Types.ObjectId,
            ref: 'Business',
            required: true,
            index: true,
        },
        employeeId: {
            type: Schema.Types.ObjectId,
            ref: 'Employee',
            required: true,
            index: true,
        },
        date: {
            type: Date,
            required: true,
        },
        status: {
            type: String,
            enum: Object.values(AttendanceStatus),
            required: true,
        },
        note: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Ensure an employee can only have one attendance record per day per business
attendanceSchema.index({ businessId: 1, employeeId: 1, date: 1 }, { unique: true });

export const Attendance = mongoose.model<IAttendance>('Attendance', attendanceSchema);
