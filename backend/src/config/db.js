const mongoose = require("mongoose");

let mongod = null;

const connectDB = async () => {
  try {
    // Attempt standard connection first
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    console.log(`Compass Connection String: ${process.env.MONGODB_URI}`);
  } catch (error) {
    console.log("Local MongoDB connection failed. Starting MongoMemoryServer fallback...");
    try {
      const { MongoMemoryServer } = require("mongodb-memory-server");
      mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      const conn = await mongoose.connect(uri);
      console.log(`In-Memory MongoDB connected: ${conn.connection.host}`);
      console.log(`\n==================================================`);
      console.log(`🍃 MONGO DB COMPASS CONNECTION STRING:`);
      console.log(`${uri}`);
      console.log(`==================================================\n`);
    } catch (memError) {
      console.error("Failed to start in-memory MongoDB:", memError.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
