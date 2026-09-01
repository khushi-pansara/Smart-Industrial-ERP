const mongoose = require('mongoose');

const productionSchema = new mongoose.Schema(
  {
    productionNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      default: '',
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      default: null,
    },
    orderNumber: {
      type: String,
      trim: true,
      uppercase: true,
      default: '',
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      default: null,
    },
    customerName: {
      type: String,
      trim: true,
      default: '',
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    productName: {
      type: String,
      trim: true,
      default: '',
    },
    material: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      trim: true,
      default: '',
    },
    plannedQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    producedQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    rejectedQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    reworkQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    acceptedQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    unit: {
      type: String,
      trim: true,
      default: 'KG',
    },
    machine: {
      type: String,
      trim: true,
      default: '',
    },
    operator: {
      type: String,
      trim: true,
      default: '',
    },
    shift: {
      type: String,
      trim: true,
      default: 'Shift 1',
    },
    priority: {
      type: String,
      enum: ['Normal', 'High', 'Urgent', 'Critical'],
      default: 'Normal',
    },
    status: {
      type: String,
      enum: ['Draft', 'Pending', 'Planned', 'Waiting Allocation', 'Allocated', 'Running', 'Paused', 'On Hold', 'Ready for Quality', 'Completed', 'Accepted', 'Rework', 'Rejected', 'Delayed', 'Cancelled'],
      default: 'Planned',
    },
    qualityStatus: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rework', 'Rejected'],
      default: 'Pending',
    },
    productionDate: {
      type: Date,
      default: null,
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
    expectedCompletion: {
      type: String,
      trim: true,
      default: '',
    },
    efficiency: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    downtimeMinutes: {
      type: Number,
      default: 0,
      min: 0,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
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

productionSchema.index({ productionNumber: 1 }, { unique: true, sparse: true });
productionSchema.index({ order: 1 });
productionSchema.index({ product: 1 });
productionSchema.index({ status: 1 });
productionSchema.index({ productionDate: 1 });
productionSchema.index({ company: 1 });

module.exports = mongoose.model('Production', productionSchema);
