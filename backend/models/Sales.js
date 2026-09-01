const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema(
  {
    salesNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      default: '',
    },
    recordType: {
      type: String,
      enum: ['Sales Order', 'Quotation', 'Invoice', 'Receivable', 'Sales Return', 'Sales History'],
      default: 'Sales Order',
    },
    salesOrderNumber: {
      type: String,
      trim: true,
      uppercase: true,
      default: '',
    },
    quotationNumber: {
      type: String,
      trim: true,
      uppercase: true,
      default: '',
    },
    invoiceNumber: {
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
    contactPerson: {
      type: String,
      trim: true,
      default: '',
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    gstin: {
      type: String,
      trim: true,
      uppercase: true,
      default: '',
    },
    product: {
      type: String,
      trim: true,
      default: '',
    },
    productName: {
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
    totalAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    amountReceived: {
      type: Number,
      default: 0,
      min: 0,
    },
    outstandingAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    paymentStatus: {
      type: String,
      enum: ['Paid', 'Partially Paid', 'Pending', 'Unpaid', 'Overdue'],
      default: 'Pending',
    },
    deliveryStatus: {
      type: String,
      enum: ['Confirmed', 'Production', 'Ready', 'Dispatched', 'Delivered', 'Pending'],
      default: 'Pending',
    },
    returnStatus: {
      type: String,
      enum: ['No Return', 'Under Process', 'Closed', 'Partially Approved'],
      default: 'No Return',
    },
    settlementType: {
      type: String,
      enum: ['Replacement', 'Credit Note', 'Refund', 'Debit Note', 'Cash'],
      default: 'Replacement',
    },
    settlementStatus: {
      type: String,
      enum: ['Pending', 'Completed', 'Partially Completed'],
      default: 'Pending',
    },
    inspectionStatus: {
      type: String,
      enum: ['Approved', 'Partially Approved', 'Rejected', 'Pending'],
      default: 'Pending',
    },
    stockAdjustment: {
      type: String,
      enum: ['Pending', 'Completed'],
      default: 'Pending',
    },
    salesperson: {
      type: String,
      trim: true,
      default: '',
    },
    dueDate: {
      type: Date,
      default: null,
    },
    orderDate: {
      type: Date,
      default: null,
    },
    invoiceDate: {
      type: Date,
      default: null,
    },
    validUntil: {
      type: Date,
      default: null,
    },
    returnDate: {
      type: Date,
      default: null,
    },
    paymentMode: {
      type: String,
      trim: true,
      default: '',
    },
    paymentReference: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['Draft', 'Sent', 'Negotiation', 'Approved', 'Converted', 'Expired', 'Issued', 'Paid', 'Partial', 'Pending', 'Closed', 'Under Process', 'Open', 'Confirmed', 'Production', 'Ready', 'Dispatched', 'Delivered', 'Cancelled'],
      default: 'Draft',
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

salesSchema.index({ salesNumber: 1 }, { unique: true, sparse: true });
salesSchema.index({ customer: 1 });
salesSchema.index({ salesOrderNumber: 1 });
salesSchema.index({ invoiceNumber: 1 });
salesSchema.index({ paymentStatus: 1 });
salesSchema.index({ deliveryStatus: 1 });
salesSchema.index({ status: 1 });
salesSchema.index({ recordType: 1 });

module.exports = mongoose.model('Sales', salesSchema);
