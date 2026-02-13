const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    mobile: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    email: {
        type: String,
        unique: true,
        sparse: true, // Allows null/undefined to be non-unique
        trim: true,
        lowercase: true,
    },
    role: {
        type: String,
        enum: ['Customer', 'Agent', 'Admin'],
        default: 'Customer',
    },
    status: {
        type: String,
        enum: ['Active', 'Banned', 'Pending'],
        default: 'Active',
    },
    isVerified: {
        type: Boolean,
        default: false, // For Agents
    },
    otpHash: String,
    otpExpiry: Date,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('User', userSchema);
