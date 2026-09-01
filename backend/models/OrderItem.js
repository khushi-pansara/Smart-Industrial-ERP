const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      default: null,
    },
    productId: {
      type: String,
      trim: true,
      default: '',
    },
    productName: {
      type: String,
      trim: true,
      default: '',
    },
    hsn: {
      type: String,
      trim: true,
      default: '',
    },
    material: {
      type: String,
      trim: true,
      default: '',
    },
    dimensionType: {
      type: String,
      enum: ['1 Dimension', '2 Dimensions', '3 Dimensions'],
      default: '1 Dimension',
    },
    dimensionUnit: {
      type: String,
      enum: ['mm', 'cm', 'm', 'in'],
      default: 'mm',
    },
    dimensionValues: {
      type: [String],
      default: [''],
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    unit: {
      type: String,
      enum: ['KG', 'Nos'],
      default: 'KG',
    },
    rate: {
      type: Number,
      default: 0,
      min: 0,
    },
    amount: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      default: 'Active',
    },
  },
  { timestamps: true }
);

orderItemSchema.index({ order: 1 });
orderItemSchema.index({ product: 1 });
orderItemSchema.index({ hsn: 1 });

module.exports = mongoose.model('OrderItem', orderItemSchema);
