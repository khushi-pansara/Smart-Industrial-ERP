const mongoose = require("mongoose");

const machineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Machine name is required."],
      unique: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Running", "Idle", "Maintenance"],
      default: "Idle",
    },
    currentProduct: {
      type: String,
      trim: true,
      default: "",
    },
    currentProductionOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProductionOrder",
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
  }
);

const Machine = mongoose.model("Machine", machineSchema);

module.exports = Machine;
