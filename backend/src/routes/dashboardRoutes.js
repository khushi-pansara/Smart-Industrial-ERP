const express = require("express");
const router = express.Router();
const { getStats, getRecentOrders } = require("../controllers/dashboardController");
const { protect } = require("../middleware/auth");

router.get("/stats", protect, getStats);
router.get("/recent-orders", protect, getRecentOrders);

module.exports = router;
