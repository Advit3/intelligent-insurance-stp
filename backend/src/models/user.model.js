import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: [true, "Custom User ID is required"],
        unique: true,
        index: true // Indexed for faster lookup
    },
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    role: {
        type: String,
        enum: ['POLICYHOLDER', 'ADMIN'],
        default: 'POLICYHOLDER'
    },
    // USP Feature: Dynamic Trust Score
    trustScore: {
        type: Number,
        default: 80, // New users start at 80/100
        min: 0,
        max: 100
    }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);