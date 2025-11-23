const mongoose = require('mongoose');

// Use environment variables in a real app (e.g., using dotenv)
// For now, we'll keep it as a constant.
require('dotenv').config()
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zamstores_db';
console.log('MongoDB URI:', MONGO_URI);
/**
 * Connects to the MongoDB database using Mongoose.
 */
const connectDB = async () => {
    try {
        // Set strictQuery to false to prepare for Mongoose 7/8+ compatibility
        mongoose.set('strictQuery', false);
        
        await mongoose.connect(MONGO_URI);
        
        console.log('--- MongoDB connected successfully! ---');
    } catch (err) {
        console.error('!!! MongoDB connection failed: ', err.message);
        // Exit process with failure
        process.exit(1);
    }
};

module.exports = connectDB;