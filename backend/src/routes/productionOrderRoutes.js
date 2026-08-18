const express = require("express");
const router = express.Router();
const {
  getProductionStats,
  getProductionOrders,
  getProductionOrder,
  createProductionOrder,
  updateProductionOrder,
} = require("../controllers/productionOrderController");
const { protect } = require("../middleware/auth");

router.get("/stats", protect, getProductionStats);
router.get("/", protect, getProductionOrders);
router.post("/", protect, createProductionOrder);
router.get("/:id", protect, getProductionOrder);
router.put("/:id", protect, updateProductionOrder);

module.exports = router;
