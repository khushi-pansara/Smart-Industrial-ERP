const Counter = require("../models/Counter");

/**
 * Generate a sequential number string like "ORD-2026-001".
 * Uses atomic findOneAndUpdate to avoid race conditions.
 *
 * @param {string} prefix - e.g. "ORD", "PROD", "DSP"
 * @param {string} counterName - e.g. "order", "production", "dispatch"
 * @returns {Promise<string>} The generated number string.
 */
const generateSequenceNo = async (prefix, counterName) => {
  const year = new Date().getFullYear();

  const counter = await Counter.findOneAndUpdate(
    { _id: counterName },
    { $inc: { sequence: 1 } },
    { returnDocument: "after", upsert: true }
  );

  const padded = String(counter.sequence).padStart(3, "0");
  return `${prefix}-${year}-${padded}`;
};

module.exports = generateSequenceNo;
