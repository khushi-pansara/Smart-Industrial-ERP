const express = require("express");
const router = express.Router();
const { getMachines, updateMachine } = require("../controllers/machineController");
const { protect } = require("../middleware/auth");

router.get("/", protect, getMachines);
router.put("/:id", protect, updateMachine);

module.exports = router;
