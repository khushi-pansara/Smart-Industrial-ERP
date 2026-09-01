const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      default: '',
    },
    module: {
      type: String,
      trim: true,
      default: 'Sales',
    },
    reportType: {
      type: String,
      trim: true,
      default: 'Custom Report',
    },
    dateRange: {
      type: String,
      trim: true,
      default: '',
    },
    fromDate: {
      type: Date,
      default: null,
    },
    toDate: {
      type: Date,
      default: null,
    },
    groupBy: {
      type: String,
      trim: true,
      default: '',
    },
    format: {
      type: String,
      enum: ['PDF', 'Excel', 'CSV', 'HTML'],
      default: 'PDF',
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      default: null,
    },
    rows: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Ready', 'Generating', 'Failed', 'Draft'],
      default: 'Ready',
    },
    includeSummary: {
      type: Boolean,
      default: true,
    },
    includeDetails: {
      type: Boolean,
      default: true,
    },
    includeCharts: {
      type: Boolean,
      default: true,
    },
    includeInactive: {
      type: Boolean,
      default: false,
    },
    remarks: {
      type: String,
      trim: true,
      default: '',
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastUpdated: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

reportSchema.index({ module: 1 });
reportSchema.index({ reportType: 1 });
reportSchema.index({ status: 1 });
reportSchema.index({ company: 1 });

module.exports = mongoose.model('Report', reportSchema);
