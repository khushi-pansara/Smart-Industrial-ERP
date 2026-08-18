const express = require("express");
const router = express.Router();
const {
  getDispatchStats,
  getDispatches,
  createDispatch,
  updateDispatch,
  getReadyOrders,
} = require("../controllers/dispatchController");
const { protect } = require("../middleware/auth");

router.get("/stats", protect, getDispatchStats);
router.get("/ready-orders", protect, getReadyOrders);
router.get("/", protect, getDispatches);
router.post("/", protect, createDispatch);
router.put("/:id", protect, updateDispatch);

module.exports = router;
