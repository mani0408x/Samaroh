const express = require('express');
const router = express.Router();
const LockService = require('../services/LockService');

// TEST ROUTE: Lock a slot
router.post('/lock-slot', async (req, res) => {
    const { venueId, date, slotType, userId } = req.body;

    try {
        const success = await LockService.acquireLock(venueId, date, slotType, userId);
        if (success) {
            res.json({ success: true, message: 'Slot locked successfully' });
        } else {
            res.status(409).json({ success: false, message: 'Slot is already locked or booked' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error properly' });
    }
});

// TEST ROUTE: Check availability
router.get('/check-slot', async (req, res) => {
    const { venueId, date, slotType } = req.query;

    try {
        const result = await LockService.isSlotAvailable(venueId, date, slotType);
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
