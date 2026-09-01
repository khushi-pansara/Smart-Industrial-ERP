const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema(
  {
    addressLine1: { type: String, trim: true, default: '' },
    addressLine2: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    district: { type: String, trim: true, default: '' },
    state: { type: String, trim: true, default: '' },
    country: { type: String, trim: true, default: 'India' },
    postalCode: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, default: '' },
    designation: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const contactsSchema = new mongoose.Schema(
  {
    authorizedPerson: { type: contactSchema, default: () => ({}) },
    accounts: { type: contactSchema, default: () => ({}) },
    sales: { type: contactSchema, default: () => ({}) },
  },
  { _id: false }
);

const bankSchema = new mongoose.Schema(
  {
    accountHolderName: { type: String, trim: true, default: '' },
    bankName: { type: String, trim: true, default: '' },
    branch: { type: String, trim: true, default: '' },
    accountNumber: { type: String, trim: true, default: '' },
    ifscCode: { type: String, trim: true, default: '' },
    accountType: { type: String, trim: true, default: '' },
    swiftCode: { type: String, trim: true, default: '' },
    upiId: { type: String, trim: true, default: '' },
    paymentInstructions: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const operationsSchema = new mongoose.Schema(
  {
    financialYearStart: { type: String, trim: true, default: 'April' },
    financialYearEnd: { type: String, trim: true, default: 'March' },
    baseCurrency: { type: String, trim: true, default: 'INR' },
    timezone: { type: String, trim: true, default: 'Asia/Kolkata' },
    dateFormat: { type: String, trim: true, default: 'DD/MM/YYYY' },
    quantityUnit: { type: String, trim: true, default: 'KG' },
    lengthUnit: { type: String, trim: true, default: 'MM' },
    totalMachines: { type: String, trim: true, default: '' },
    primaryWarehouse: { type: String, trim: true, default: '' },
    productionApprovalRequired: { type: Boolean, default: true },
    qualityCheckRequired: { type: Boolean, default: true },
    lowStockAlerts: { type: Boolean, default: true },
    allowNegativeStock: { type: Boolean, default: false },
  },
  { _id: false }
);

const numberingSchema = new mongoose.Schema(
  {
    salesOrderPrefix: { type: String, trim: true, default: 'SO' },
    quotationPrefix: { type: String, trim: true, default: 'QT' },
    invoicePrefix: { type: String, trim: true, default: 'INV' },
    purchaseOrderPrefix: { type: String, trim: true, default: 'PO' },
    grnPrefix: { type: String, trim: true, default: 'GRN' },
    productionOrderPrefix: { type: String, trim: true, default: 'PROD' },
  },
  { _id: false }
);

const sharingSchema = new mongoose.Schema(
  {
    includeGST: { type: Boolean, default: true },
    includePAN: { type: Boolean, default: true },
    includeCIN: { type: Boolean, default: true },
    includeBankDetails: { type: Boolean, default: true },
    includeRegisteredAddress: { type: Boolean, default: true },
    includeContactDetails: { type: Boolean, default: true },
    includeWebsite: { type: Boolean, default: true },
    includeAuthorizedPerson: { type: Boolean, default: false },
    footerNote: { type: String, trim: true, default: "This document is generated from the company's ERP master information." },
  },
  { _id: false }
);

const companyLocationSchema = new mongoose.Schema(
  {
    id: { type: String, trim: true },
    name: { type: String, trim: true, default: '' },
    type: { type: String, trim: true, default: 'Factory' },
    code: { type: String, trim: true, default: '' },
    address: { type: String, trim: true, default: '' },
    addressLine1: { type: String, trim: true, default: '' },
    addressLine2: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    state: { type: String, trim: true, default: '' },
    postalCode: { type: String, trim: true, default: '' },
    country: { type: String, trim: true, default: 'India' },
    contact: { type: String, trim: true, default: '' },
    manager: { type: String, trim: true, default: '' },
    status: { type: String, trim: true, default: 'Active' },
    primary: { type: Boolean, default: false },
    createdAt: { type: String, trim: true, default: '' },
    employees: { type: Number, default: 0 },
    machines: { type: Number, default: 0 },
    warehouses: { type: Number, default: 0 },
    departments: [{ type: String, trim: true }],
    operations: [{ type: String, trim: true }],
  },
  { _id: false }
);

const companyDocumentSchema = new mongoose.Schema(
  {
    id: { type: String, trim: true },
    name: { type: String, trim: true, default: '' },
    type: { type: String, trim: true, default: '' },
    fileName: { type: String, trim: true, default: '' },
    status: { type: String, trim: true, default: 'Available' },
    uploadedOn: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    category: { type: String, trim: true, default: '' },
    ready: { type: Boolean, default: false },
  },
  { _id: false }
);

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true, uppercase: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    address: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },

    legalName: { type: String, trim: true, default: '' },
    displayName: { type: String, trim: true, default: '' },
    companyCode: { type: String, trim: true, uppercase: true, default: '' },
    businessType: { type: String, trim: true, default: 'Manufacturing' },
    industry: { type: String, trim: true, default: '' },
    constitution: { type: String, trim: true, default: '' },
    incorporationDate: { type: String, trim: true, default: '' },
    website: { type: String, trim: true, default: '' },
    primaryEmail: { type: String, trim: true, lowercase: true, default: '' },
    primaryPhone: { type: String, trim: true, default: '' },
    alternatePhone: { type: String, trim: true, default: '' },
    companyDescription: { type: String, trim: true, default: '' },

    gstin: { type: String, trim: true, uppercase: true, default: '' },
    pan: { type: String, trim: true, uppercase: true, default: '' },
    cin: { type: String, trim: true, uppercase: true, default: '' },
    tan: { type: String, trim: true, uppercase: true, default: '' },
    udyamNumber: { type: String, trim: true, default: '' },
    iecNumber: { type: String, trim: true, default: '' },
    msmeRegistered: { type: Boolean, default: false },
    gstRegistered: { type: Boolean, default: true },
    gstRegistrationType: { type: String, trim: true, default: 'Regular' },
    defaultGST: { type: String, trim: true, default: '18' },

    registeredAddress: { type: addressSchema, default: () => ({}) },
    communicationAddress: { type: addressSchema, default: () => ({}) },
    contacts: { type: contactsSchema, default: () => ({}) },
    bank: { type: bankSchema, default: () => ({}) },
    operations: { type: operationsSchema, default: () => ({}) },
    numbering: { type: numberingSchema, default: () => ({}) },
    sharing: { type: sharingSchema, default: () => ({}) },

    locations: [companyLocationSchema],
    documents: [companyDocumentSchema],

    lastUpdated: { type: Date, default: null },
  },
  { timestamps: true }
);

companySchema.index({ companyCode: 1 }, { unique: true, sparse: true });
companySchema.index({ primaryEmail: 1 }, { sparse: true });

module.exports = mongoose.model('Company', companySchema);
