const express = require("express");
const router = express.Router();
const { seedDatabase } = require("../controllers/seedController");

// No authentication on seed — it already blocks production mode internally
router.post("/", seedDatabase);

module.exports = router;
