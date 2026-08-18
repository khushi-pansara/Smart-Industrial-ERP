const mongoose = require("mongoose");

// Subdocument schema for each line item in an order
const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
  },
  productName: {
    type: String,
    required: [true, "Product name is required."],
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
    type: Number,
    required: [true, "Quantity is required."],
    min: [0.001, "Quantity must be greater than 0."],
  },
  unit: {
    type: String,
    enum: ["KG", "MT", "PCS", "Sheet", "Meter"],
    default: "KG",
  },
  rate: {
    type: Number,
    required: [true, "Rate is required."],
    min: [0, "Rate cannot be negative."],
  },
  amount: {
    type: Number,
    default: 0,
  },
});

const orderSchema = new mongoose.Schema(
  {
    orderNo: {
      type: String,
      unique: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: [true, "Customer is required."],
    },
    // Snapshot of customer info at time of order (for display without always populating)
    customerSnapshot: {
      customerName: String,
      customerCode: String,
      contactPerson: String,
      phone: String,
      email: String,
      billingAddress: String,
      shippingAddress: String,
    },
    poNumber: {
      type: String,
      trim: true,
      default: "",
    },
    orderDate: {
      type: Date,
      required: [true, "Order date is required."],
    },
    deliveryDate: {
      type: Date,
      required: [true, "Delivery date is required."],
    },
    priority: {
      type: String,
      enum: ["Normal", "High", "Urgent", "Critical"],
      default: "Normal",
    },
    paymentTerms: {
      type: String,
      enum: ["Advance", "7 Days", "15 Days", "30 Days", "45 Days", "60 Days"],
      default: "30 Days",
    },
    salesPerson: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: [
        "Draft",
        "Pending",
        "Confirmed",
        "In Production",
        "Ready",
        "Dispatched",
        "Delivered",
        "Delayed",
        "Cancelled",
      ],
      default: "Pending",
    },
    items: {
      type: [orderItemSchema],
      required: [true, "Order must have at least one item."],
      validate: {
        validator: (items) => items.length > 0,
        message: "Order must have at least one item.",
      },
    },
    gstPercent: {
      type: Number,
      default: 18,
      min: 0,
      max: 100,
    },
    subtotal: {
      type: Number,
      default: 0,
    },
    gstAmount: {
      type: Number,
      default: 0,
    },
    grandTotal: {
      type: Number,
      default: 0,
    },
    notes: {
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

// Auto-calculate amounts before saving
orderSchema.pre("save", function () {
  // Calculate each item's amount
  if (this.items && Array.isArray(this.items)) {
    this.items.forEach((item) => {
      item.amount = item.quantity * item.rate;
    });

    // Calculate totals
    this.subtotal = this.items.reduce((sum, item) => sum + item.amount, 0);
    this.gstAmount = this.subtotal * (this.gstPercent / 100);
    this.grandTotal = this.subtotal + this.gstAmount;
  }
});

// Indexes for common queries
orderSchema.index({ status: 1 });
orderSchema.index({ customer: 1 });
orderSchema.index({ createdAt: -1 });
orderSchema.index({ deliveryDate: 1 });

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
