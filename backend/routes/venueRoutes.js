const express = require('express');
const router = express.Router();
const Venue = require('../models/Venue');

// GET all venues
router.get('/', async (req, res) => {
    try {
        const venues = await Venue.find();
        res.json(venues);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create a venue
router.post('/', async (req, res) => {
    const venue = new Venue({
        name: req.body.name,
        location: {
            // Default to point if not provided, for now simplified
            type: 'Point',
            coordinates: [0, 0]
        },
        address: req.body.address,
        capacity: req.body.capacity,
        pricing: {
            normalDayPrice: req.body.pricing?.normalDayPrice,
            weekendPrice: req.body.pricing?.weekendPrice,
            extremeLaganPrice: req.body.pricing?.extremeLaganPrice
        },
        // Mock Agent ID for now (In real app, get from Auth middleware)
        agentId: req.body.agentId || '65ca8b9e8f4b3a1a2b3c4d5e'
    });

    try {
        const newVenue = await venue.save();
        res.status(201).json(newVenue);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
