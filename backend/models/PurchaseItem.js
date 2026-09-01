const mongoose = require('mongoose');

const purchaseItemSchema = new mongoose.Schema(
  {
    purchase: { type: mongoose.Schema.Types.ObjectId, ref: 'Purchase', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    productName: { type: String, trim: true, default: '' },
    sku: { type: String, trim: true, default: '' },
    material: { type: String, trim: true, default: '' },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, trim: true, default: 'KG' },
    rate: { type: Number, required: true, min: 0 },
    amount: { type: Number, default: 0, min: 0 },
    taxPercent: { type: Number, default: 18, min: 0, max: 100 },
    taxAmount: { type: Number, default: 0, min: 0 },
    totalAmount: { type: Number, default: 0, min: 0 },
    warehouse: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse', default: null },
    warehouseName: { type: String, trim: true, default: '' },
    receivedQuantity: { type: Number, default: 0, min: 0 },
    acceptedQuantity: { type: Number, default: 0, min: 0 },
    rejectedQuantity: { type: Number, default: 0, min: 0 },
    status: {
      type: String,
      enum: ['Pending', 'Received', 'Partially Received', 'Rejected', 'Cancelled'],
      default: 'Pending',
    },
    lastUpdated: { type: Date, default: null },
  },
  { timestamps: true }
);

purchaseItemSchema.index({ purchase: 1 });
purchaseItemSchema.index({ product: 1 });
purchaseItemSchema.index({ warehouse: 1 });

module.exports = mongoose.model('PurchaseItem', purchaseItemSchema);
