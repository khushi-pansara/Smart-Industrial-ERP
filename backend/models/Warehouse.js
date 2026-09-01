const mongoose = require('mongoose');

const warehouseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true, unique: true, uppercase: true },
    type: { type: String, trim: true, default: 'Warehouse' },
    status: { type: String, trim: true, default: 'Active' },
    primary: { type: Boolean, default: false },

    address: { type: String, trim: true, default: '' },
    addressLine1: { type: String, trim: true, default: '' },
    addressLine2: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    state: { type: String, trim: true, default: '' },
    postalCode: { type: String, trim: true, default: '' },
    country: { type: String, trim: true, default: 'India' },

    manager: { type: String, trim: true, default: '' },
    contact: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, lowercase: true, default: '' },

    employees: { type: Number, default: 0 },
    machines: { type: Number, default: 0 },
    warehouses: { type: Number, default: 0 },
    departments: [{ type: String, trim: true }],
    operations: [{ type: String, trim: true }],

    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', default: null },
    location: { type: String, trim: true, default: '' },
    createdAtText: { type: String, trim: true, default: '' },
    lastUpdated: { type: Date, default: null },
  },
  { timestamps: true }
);

warehouseSchema.index({ company: 1 });
warehouseSchema.index({ status: 1 });
warehouseSchema.index({ type: 1 });

module.exports = mongoose.model('Warehouse', warehouseSchema);
