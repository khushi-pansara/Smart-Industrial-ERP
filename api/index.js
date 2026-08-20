require("dotenv").config();
const app = require("../backend/src/app");
const connectDB = require("../backend/src/config/db");

// Connect to the database
connectDB();

// Export the Express app for Vercel serverless
module.exports = app;
