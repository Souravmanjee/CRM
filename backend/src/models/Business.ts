import mongoose, { Document, Schema } from 'mongoose';

export interface IBusiness extends Document {
    ownerId: string; // Firebase UID
    name: string;
    businessType?: string;
    phone?: string;
    email?: string;
    address?: string;
    logo?: string;
    themeColor?: string;
    createdAt: Date;
    updatedAt: Date;
}

const businessSchema = new Schema<IBusiness>(
    {
        ownerId: {
            type: String,
            required: true,
            index: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        businessType: {
            type: String,
            trim: true,
        },
        phone: {
            type: String,
            trim: true,
        },
        email: {
            type: String,
            trim: true,
            lowercase: true,
        },
        address: {
            type: String,
            trim: true,
        },
        logo: {
            type: String,
        },
        themeColor: {
            type: String,
            default: '#3b82f6', // blue-500
        },
    },
    {
        timestamps: true,
    }
);

export const Business = mongoose.model<IBusiness>('Business', businessSchema);
