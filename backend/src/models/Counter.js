const mongoose = require("mongoose");

/**
 * Counter model for auto-incrementing sequence numbers.
 * Used to generate order numbers like ORD-2026-001.
 */
const counterSchema = new mongoose.Schema({
  _id: {
    type: String,
    required: true,
  },
  sequence: {
    type: Number,
    default: 0,
  },
});

const Counter = mongoose.model("Counter", counterSchema);

module.exports = Counter;
