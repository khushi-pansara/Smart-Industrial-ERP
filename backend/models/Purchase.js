const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema(
  {
    purchaseNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      default: '',
    },
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Supplier',
      required: true,
    },
    supplierName: {
      type: String,
      trim: true,
      default: '',
    },
    material: {
      type: String,
      trim: true,
      default: '',
    },
    quantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    unit: {
      type: String,
      trim: true,
      default: 'KG',
    },
    rate: {
      type: Number,
      default: 0,
      min: 0,
    },
    subtotal: {
      type: Number,
      default: 0,
      min: 0,
    },
    taxPercent: {
      type: Number,
      default: 18,
      min: 0,
      max: 100,
    },
    taxAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    total: {
      type: Number,
      default: 0,
      min: 0,
    },
    orderDate: {
      type: Date,
      default: null,
    },
    expectedDate: {
      type: Date,
      default: null,
    },
    paymentTerms: {
      type: String,
      trim: true,
      default: '30 Days',
    },
    poStatus: {
      type: String,
      enum: ['Draft', 'Pending Approval', 'Approved', 'Rejected', 'Cancelled'],
      default: 'Draft',
    },
    deliveryStatus: {
      type: String,
      enum: ['Pending', 'In Transit', 'Received', 'Partial', 'Delayed'],
      default: 'Pending',
    },
    paymentStatus: {
      type: String,
      enum: ['Unpaid', 'Pending', 'Partially Paid', 'Paid', 'Overdue'],
      default: 'Unpaid',
    },
    remarks: {
      type: String,
      trim: true,
      default: '',
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    lastUpdated: {
      type: Date,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

purchaseSchema.index({ purchaseNumber: 1 }, { unique: true, sparse: true });
purchaseSchema.index({ supplier: 1 });
purchaseSchema.index({ poStatus: 1 });
purchaseSchema.index({ deliveryStatus: 1 });
purchaseSchema.index({ company: 1 });

module.exports = mongoose.model('Purchase', purchaseSchema);
