const mongoose = require('mongoose');

const inventoryMovementSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      default: null,
    },
    itemName: {
      type: String,
      trim: true,
      default: '',
    },
    stockType: {
      type: String,
      enum: ['raw_material', 'finished_goods'],
      default: 'raw_material',
    },
    batch: {
      type: String,
      trim: true,
      default: '',
    },
    transactionType: {
      type: String,
      enum: ['stock_entry', 'stock_issue', 'stock_transfer', 'production_receipt', 'manual_adjustment'],
      default: 'stock_entry',
    },
    quantityIn: {
      type: Number,
      default: 0,
      min: 0,
    },
    quantityOut: {
      type: Number,
      default: 0,
      min: 0,
    },
    balanceAfter: {
      type: Number,
      default: 0,
    },
    unit: {
      type: String,
      trim: true,
      default: 'KG',
    },
    sourceDestination: {
      type: String,
      trim: true,
      default: '',
    },
    reference: {
      type: String,
      trim: true,
      default: '',
    },
    handledBy: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    fromLocation: {
      type: String,
      trim: true,
      default: '',
    },
    toLocation: {
      type: String,
      trim: true,
      default: '',
    },
    remarks: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['posted', 'completed', 'approved', 'issued'],
      default: 'posted',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true }
);

inventoryMovementSchema.index({ transactionType: 1, createdAt: -1 });
inventoryMovementSchema.index({ stockType: 1, createdAt: -1 });

module.exports = mongoose.model('InventoryMovement', inventoryMovementSchema);
