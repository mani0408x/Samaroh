const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Redis = require('ioredis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/samaroh')
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.warn('⚠️ MongoDB Connection Failed (App will run without DB):', err.message));

// Redis Connection
const redis = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    lazyConnect: true,
    retryStrategy: (times) => {
        if (times > 3) {
            console.warn('⚠️ Redis unreachable. Locking features will be disabled.');
            return null;
        }
        return 2000;
    }
});

redis.on('connect', () => console.log('✅ Redis Connected'));
redis.on('error', (err) => {
    // Suppress unhandled error events to prevent crash
    console.warn('⚠️ Redis Connection Error (Is Redis running?):', err.message);
});

const path = require('path');
app.use(express.static('public')); // Serve static files from public folder

// Routes
app.get('/', (req, res) => {
    // Send the test dashboard if visited in browser
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const bookingRoutes = require('./routes/bookingRoutes');
const venueRoutes = require('./routes/venueRoutes');

app.use('/api/bookings', bookingRoutes);
app.use('/api/venues', venueRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
