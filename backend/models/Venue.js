const mongoose = require('mongoose');

const venueSchema = new mongoose.Schema({
    agentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: String,
    address: {
        type: String,
        required: true,
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    capacity: Number,
    images: [String],
    amenities: [String],
    isVerified: {
        type: Boolean,
        default: false,
    },
    pricing: {
        normalDayPrice: Number,
        weekendPrice: Number,
        highDemandPrice: Number,
        extremeLaganPrice: Number,
        extremeLaganDates: [Date],
    },
    services: [{
        name: String.toString,
        type: {
            type: String,
            enum: ['Fixed', 'PerGuest'],
        },
        price: Number,
        isAvailable: {
            type: Boolean,
            default: true,
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

venueSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Venue', venueSchema);
