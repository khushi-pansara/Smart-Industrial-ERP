const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");

const errorHandler = require("./middleware/errorHandler");

// Route imports
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const productRoutes = require("./routes/productRoutes");
const customerRoutes = require("./routes/customerRoutes");
const orderRoutes = require("./routes/orderRoutes");
const productionOrderRoutes = require("./routes/productionOrderRoutes");
const dispatchRoutes = require("./routes/dispatchRoutes");
const machineRoutes = require("./routes/machineRoutes");
const seedRoutes = require("./routes/seedRoutes");

const app = express();

// ---------------------
// Security middleware
// ---------------------
app.use(helmet());

// ---------------------
// CORS
// ---------------------
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

// ---------------------
// Body parsers
// ---------------------
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ---------------------
// Static file serving (uploads)
// ---------------------
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// ---------------------
// API routes
// ---------------------
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/products", productRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/production-orders", productionOrderRoutes);
app.use("/api/dispatches", dispatchRoutes);
app.use("/api/machines", machineRoutes);
app.use("/api/seed", seedRoutes);

// ---------------------
// Health check
// ---------------------
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Smart Industrial ERP API is running." });
});

// ---------------------
// 404 handler
// ---------------------
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ---------------------
// Error handler (must be last)
// ---------------------
app.use(errorHandler);

module.exports = app;
