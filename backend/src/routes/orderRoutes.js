const express = require("express");
const router = express.Router();
const {
  getOrderStats,
  getOrders,
  getOrder,
  createOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");
const { protect } = require("../middleware/auth");

// Stats must be before /:id to avoid conflict
router.get("/stats", protect, getOrderStats);

router.get("/", protect, getOrders);
router.post("/", protect, createOrder);
router.get("/:id", protect, getOrder);
router.put("/:id", protect, updateOrder);
router.delete("/:id", protect, deleteOrder);

module.exports = router;
