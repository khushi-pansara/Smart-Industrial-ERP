const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      default: '',
    },
    code: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
      sparse: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    parentCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null,
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
    lastUpdated: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

categorySchema.index({ code: 1 }, { unique: true, sparse: true });
categorySchema.index({ parentCategory: 1 });
categorySchema.index({ status: 1 });

module.exports = mongoose.model('Category', categorySchema);
