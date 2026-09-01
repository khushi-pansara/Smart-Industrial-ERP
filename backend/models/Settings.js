const mongoose = require('mongoose');

const generalSettingsSchema = new mongoose.Schema(
  {
    language: { type: String, default: 'English', trim: true },
    landingPage: { type: String, default: '/home', trim: true },
    dateFormat: { type: String, default: 'DD/MM/YYYY', trim: true },
    timeFormat: { type: String, default: '12-hour', trim: true },
    timezone: { type: String, default: 'Asia/Kolkata', trim: true },
    currency: { type: String, default: 'INR', trim: true },
    numberFormat: { type: String, default: 'Indian', trim: true },
    theme: { type: String, default: 'Light', trim: true },
    density: { type: String, default: 'Balanced', trim: true },
    pageSize: { type: Number, default: 25 },
    reducedMotion: { type: Boolean, default: false },
    highContrast: { type: Boolean, default: false },
    largerText: { type: Boolean, default: false },
    rememberFilters: { type: Boolean, default: true },
    preserveSidebarState: { type: Boolean, default: true },
    showHelpfulTips: { type: Boolean, default: true },
    autoRefreshDashboard: { type: Boolean, default: true },
    refreshInterval: { type: String, default: '5 minutes', trim: true },
    confirmDestructiveActions: { type: Boolean, default: true },
    confirmStatusChanges: { type: Boolean, default: true },
    compactReports: { type: Boolean, default: false },
    includeReportTimestamp: { type: Boolean, default: true },
    showReportCompanyHeader: { type: Boolean, default: true },
  },
  { _id: false }
);

const securitySettingsSchema = new mongoose.Schema(
  {
    twoFactorEnabled: { type: Boolean, default: true },
    loginAlerts: { type: Boolean, default: true },
    suspiciousActivityAlerts: { type: Boolean, default: true },
    sessionTimeout: { type: String, default: '30 minutes', trim: true },
    requirePasswordForSensitiveActions: { type: Boolean, default: true },
    requirePasswordForExports: { type: Boolean, default: false },
    rememberTrustedDevice: { type: Boolean, default: true },
    emailSecurityAlerts: { type: Boolean, default: true },
    inAppSecurityAlerts: { type: Boolean, default: true },
    hideSensitiveValues: { type: Boolean, default: false },
  },
  { _id: false }
);

const systemSettingsSchema = new mongoose.Schema(
  {
    fiscalYearStart: { type: String, default: 'April', trim: true },
    defaultUnit: { type: String, default: 'KG', trim: true },
    defaultLengthUnit: { type: String, default: 'mm', trim: true },
    decimalPrecision: { type: String, default: '2', trim: true },
    orderPrefix: { type: String, default: 'SO', trim: true },
    purchasePrefix: { type: String, default: 'PO', trim: true },
    productionPrefix: { type: String, default: 'PR', trim: true },
    invoicePrefix: { type: String, default: 'INV', trim: true },
    quotationPrefix: { type: String, default: 'QT', trim: true },
    grnPrefix: { type: String, default: 'GRN', trim: true },
    autoNumberOrders: { type: Boolean, default: true },
    autoNumberInvoices: { type: Boolean, default: true },
    autoNumberPurchase: { type: Boolean, default: true },
    autoNumberProduction: { type: Boolean, default: true },
    lowStockThreshold: { type: String, default: '10', trim: true },
    productionWarningThreshold: { type: String, default: '80', trim: true },
    receivableReminderDays: { type: String, default: '7', trim: true },
    allowNegativeStock: { type: Boolean, default: false },
    requireGRNApproval: { type: Boolean, default: true },
    requireQualityBeforeDispatch: { type: Boolean, default: true },
    requireProductionCompletionBeforeDispatch: { type: Boolean, default: true },
    autoBackup: { type: Boolean, default: true },
    backupFrequency: { type: String, default: 'Daily', trim: true },
    retainBackups: { type: String, default: '30 Days', trim: true },
    dataRetention: { type: String, default: '7 Years', trim: true },
    auditLogging: { type: Boolean, default: true },
    APIAccess: { type: Boolean, default: false },
    webhookAccess: { type: Boolean, default: false },
    cloudSync: { type: Boolean, default: false },
    integrationEnvironment: { type: String, default: 'Production', trim: true },
  },
  { _id: false }
);

const settingsSchema = new mongoose.Schema(
  {
    ownerType: {
      type: String,
      enum: ['user', 'company', 'system'],
      required: true,
      default: 'user',
    },
    ownerTypeModel: {
      type: String,
      enum: ['User', 'Company'],
      default: 'User',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'ownerTypeModel',
      default: null,
    },
    generalSettings: {
      type: generalSettingsSchema,
      default: () => ({}),
    },
    securitySettings: {
      type: securitySettingsSchema,
      default: () => ({}),
    },
    systemSettings: {
      type: systemSettingsSchema,
      default: () => ({}),
    },
    lastUpdatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

settingsSchema.index({ ownerType: 1, owner: 1 }, { unique: true, sparse: true });

module.exports = mongoose.model('Settings', settingsSchema);
