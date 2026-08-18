const mongoose = require("mongoose");

const dispatchSchema = new mongoose.Schema(
  {
    dispatchNo: {
      type: String,
      unique: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: [true, "Linked order is required."],
    },
    // Snapshot for display
    orderNo: {
      type: String,
    },
    customer: {
      type: String,
      required: [true, "Customer is required."],
      trim: true,
    },
    product: {
      type: String,
      required: [true, "Product is required."],
      trim: true,
    },
    quantity: {
      type: String,
      required: [true, "Quantity is required."],
      trim: true,
    },
    transporter: {
      type: String,
      required: [true, "Transporter is required."],
      trim: true,
    },
    vehicleNo: {
      type: String,
      trim: true,
      default: "",
    },
    trackingNo: {
      type: String,
      trim: true,
      default: "",
    },
    dispatchDate: {
      type: Date,
      required: [true, "Dispatch date is required."],
    },
    expectedDelivery: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["Ready", "Loading", "Dispatched", "In Transit", "Delivered", "Delayed"],
      default: "Ready",
    },
    podStatus: {
      type: String,
      enum: ["Pending", "Received", "Issue"],
      default: "Pending",
    },
    priority: {
      type: String,
      enum: ["Normal", "High", "Urgent", "Critical"],
      default: "Normal",
    },
    remarks: {
      type: String,
      trim: true,
      default: "",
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

dispatchSchema.index({ order: 1 });
dispatchSchema.index({ status: 1 });
dispatchSchema.index({ dispatchDate: -1 });

const Dispatch = mongoose.model("Dispatch", dispatchSchema);

module.exports = Dispatch;
