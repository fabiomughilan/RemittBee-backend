const mongoose = require('mongoose');
const config = require('../config');

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || config.mongoURI;
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;