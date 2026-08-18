const mongoose = require("mongoose");

const productionOrderSchema = new mongoose.Schema(
  {
    productionOrderNo: {
      type: String,
      unique: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: [true, "Linked sales order is required."],
    },
    // Snapshot for display
    salesOrderNo: {
      type: String,
    },
    customer: {
      type: String,
      trim: true,
    },
    product: {
      type: String,
      required: [true, "Product is required."],
      trim: true,
    },
    hsn: {
      type: String,
      trim: true,
      default: "",
    },
    specification: {
      type: String,
      trim: true,
      default: "",
    },
    quantity: {
      type: String,
      required: [true, "Quantity is required."],
    },
    machine: {
      type: String,
      trim: true,
      default: "",
    },
    shift: {
      type: String,
      enum: ["Shift A", "Shift B", "Shift C", ""],
      default: "",
    },
    priority: {
      type: String,
      enum: ["Normal", "High", "Urgent", "Critical"],
      default: "Normal",
    },
    status: {
      type: String,
      enum: [
        "Scheduled",
        "In Production",
        "Quality Check",
        "Completed",
        "Delayed",
      ],
      default: "Scheduled",
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    plannedCompletion: {
      type: Date,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

productionOrderSchema.index({ order: 1 });
productionOrderSchema.index({ status: 1 });

const ProductionOrder = mongoose.model("ProductionOrder", productionOrderSchema);

module.exports = ProductionOrder;
