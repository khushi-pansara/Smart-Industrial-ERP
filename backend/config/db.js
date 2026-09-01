const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smart-industrial-erp';

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    return mongoose.connection;
  } catch (error) {
    console.warn('MongoDB connection failed. Continuing in local development mode. Set MONGODB_URI to connect to a real MongoDB server.');
    console.warn(error.message);
    return null;
  }
};

module.exports = { connectDB };
