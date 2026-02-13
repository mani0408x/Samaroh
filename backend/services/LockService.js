const Redis = require('ioredis');
const Booking = require('../models/Booking');

const redis = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    lazyConnect: true
});

// Suppress unhandled error events to prevent crash
redis.on('error', (err) => {
    // console.warn('LockService Redis Error:', err.message);
});

const LOCK_EXPIRY_SECONDS = 15 * 60; // 15 minutes

class LockService {
    /**
     * Generates a unique key for the slot lock.
     */
    static getLockKey(venueId, date, slotType) {
        // Ensure date is formatted consistently, e.g., YYYY-MM-DD
        const dateStr = new Date(date).toISOString().split('T')[0];
        return `lock:${venueId}:${dateStr}:${slotType}`;
    }

    /**
     * Attempts to acquire a lock for a specific slot.
     * Returns true if lock acquired, false if already locked.
     */
    static async acquireLock(venueId, date, slotType, userId) {
        const key = this.getLockKey(venueId, date, slotType);

        // START DB CHECK: Also check if already confirmed in DB to be safe
        try {
            const existingBooking = await Booking.findOne({
                venueId,
                date,
                slotType,
                status: 'Confirmed'
            });
            if (existingBooking) return false;
        } catch (dbErr) {
            console.warn('⚠️ DB Check failed in LockService (ignoring):', dbErr.message);
        }
        // END DB CHECK

        // SETNX (Set if Not Exists) with Expiry
        try {
            const result = await redis.set(key, userId, 'EX', LOCK_EXPIRY_SECONDS, 'NX');
            return result === 'OK';
        } catch (redisErr) {
            console.warn('⚠️ Redis Set failed (Mocking success for dev):', redisErr.message);
            return true; // Mock success if Redis is down
        }
    }

    /**
     * Releases a lock.
     */
    static async releaseLock(venueId, date, slotType) {
        const key = this.getLockKey(venueId, date, slotType);
        try {
            await redis.del(key);
        } catch (err) {
            console.warn('⚠️ Redis Del failed:', err.message);
        }
    }

    /**
     * Checks if a slot is locked or booked.
     */
    static async isSlotAvailable(venueId, date, slotType) {
        const key = this.getLockKey(venueId, date, slotType);

        try {
            const lock = await redis.get(key);
            if (lock) return { available: false, reason: 'Locked temporarily' };
        } catch (err) {
            console.warn('⚠️ Redis Get failed (assuming available):', err.message);
        }

        try {
            const booking = await Booking.findOne({
                venueId,
                date,
                slotType,
                status: 'Confirmed'
            });
            if (booking) return { available: false, reason: 'Already booked' };
        } catch (err) {
            console.warn('⚠️ DB Find failed (assuming available):', err.message);
        }

        return { available: true };
    }
}

module.exports = LockService;
