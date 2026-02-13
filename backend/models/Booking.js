const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    venueId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Venue',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    slotType: {
        type: String,
        enum: ['Morning', 'Evening', 'FullDay'],
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
        default: 'Pending',
    },
    guestCount: Number,
    totalAmount: Number,
    tokenAmount: Number,
    selectedServices: [{
        name: String,
        price: Number,
        quantity: Number
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Compound index to prevent double booking at DB level (backup to Redis)
bookingSchema.index({ venueId: 1, date: 1, slotType: 1 }, { unique: true, partialFilterExpression: { status: 'Confirmed' } });

module.exports = mongoose.model('Booking', bookingSchema);
