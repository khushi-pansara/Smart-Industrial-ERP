const mongoose = require('mongoose');
const Settings = require('../models/Settings');
const User = require('../models/User');
const Company = require('../models/Company');
const { sendSuccess, sendError } = require('../utils/response');

const defaultGeneralSettings = {
  language: 'English',
  landingPage: '/home',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '12-hour',
  timezone: 'Asia/Kolkata',
  currency: 'INR',
  numberFormat: 'Indian',
  theme: 'Light',
  density: 'Balanced',
  pageSize: 25,
  reducedMotion: false,
  highContrast: false,
  largerText: false,
  rememberFilters: true,
  preserveSidebarState: true,
  showHelpfulTips: true,
  autoRefreshDashboard: true,
  refreshInterval: '5 minutes',
  confirmDestructiveActions: true,
  confirmStatusChanges: true,
  compactReports: false,
  includeReportTimestamp: true,
  showReportCompanyHeader: true,
};

const defaultSecuritySettings = {
  twoFactorEnabled: true,
  loginAlerts: true,
  suspiciousActivityAlerts: true,
  sessionTimeout: '30 minutes',
  requirePasswordForSensitiveActions: true,
  requirePasswordForExports: false,
  rememberTrustedDevice: true,
  emailSecurityAlerts: true,
  inAppSecurityAlerts: true,
  hideSensitiveValues: false,
};

const defaultSystemSettings = {
  fiscalYearStart: 'April',
  defaultUnit: 'KG',
  defaultLengthUnit: 'mm',
  decimalPrecision: '2',
  orderPrefix: 'SO',
  purchasePrefix: 'PO',
  productionPrefix: 'PR',
  invoicePrefix: 'INV',
  quotationPrefix: 'QT',
  grnPrefix: 'GRN',
  autoNumberOrders: true,
  autoNumberInvoices: true,
  autoNumberPurchase: true,
  autoNumberProduction: true,
  lowStockThreshold: '10',
  productionWarningThreshold: '80',
  receivableReminderDays: '7',
  allowNegativeStock: false,
  requireGRNApproval: true,
  requireQualityBeforeDispatch: true,
  requireProductionCompletionBeforeDispatch: true,
  autoBackup: true,
  backupFrequency: 'Daily',
  retainBackups: '30 Days',
  dataRetention: '7 Years',
  auditLogging: true,
  APIAccess: false,
  webhookAccess: false,
  cloudSync: false,
  integrationEnvironment: 'Production',
};

const normalizeOwnerType = (value) => {
  const raw = String(value || '').trim().toLowerCase();
  if (raw === 'company') return 'company';
  if (raw === 'system') return 'system';
  return 'user';
};

const getSettingsDocument = async ({ ownerType, ownerId, user }) => {
  const normalizedOwnerType = normalizeOwnerType(ownerType);
  const normalizedOwnerId = ownerId || (normalizedOwnerType === 'user' ? user?._id : user?.company || null);

  if (normalizedOwnerType === 'company' && (!normalizedOwnerId || !mongoose.Types.ObjectId.isValid(String(normalizedOwnerId)))) {
    return null;
  }

  if (normalizedOwnerType === 'user' && (!normalizedOwnerId || !mongoose.Types.ObjectId.isValid(String(normalizedOwnerId)))) {
    return null;
  }

  let settings = await Settings.findOne({
    ownerType: normalizedOwnerType,
    owner: normalizedOwnerId,
  });

  if (!settings) {
    settings = await Settings.create({
      ownerType: normalizedOwnerType,
      owner: normalizedOwnerId,
      ownerTypeModel: normalizedOwnerType === 'company' ? 'Company' : 'User',
      generalSettings: { ...defaultGeneralSettings },
      securitySettings: { ...defaultSecuritySettings },
      systemSettings: { ...defaultSystemSettings },
      lastUpdatedBy: user?._id || null,
    });
  }

  return settings;
};

const sanitizeSettings = (settings) => {
  if (!settings) return null;

  const doc = settings.toObject ? settings.toObject() : settings;

  return {
    _id: doc._id,
    id: doc._id,
    ownerType: doc.ownerType || 'user',
    owner: doc.owner || null,
    ownerTypeModel: doc.ownerTypeModel || 'User',
    generalSettings: {
      ...defaultGeneralSettings,
      ...(doc.generalSettings || {}),
    },
    securitySettings: {
      ...defaultSecuritySettings,
      ...(doc.securitySettings || {}),
    },
    systemSettings: {
      ...defaultSystemSettings,
      ...(doc.systemSettings || {}),
    },
    lastUpdatedBy: doc.lastUpdatedBy || null,
    createdAt: doc.createdAt || null,
    updatedAt: doc.updatedAt || null,
  };
};

const ensureOwnerExists = async (ownerType, ownerId) => {
  if (!ownerId) return false;

  if (ownerType === 'company') {
    const company = await Company.findById(ownerId);
    return Boolean(company);
  }

  const user = await User.findById(ownerId);
  return Boolean(user);
};

const getSettings = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Settings are unavailable.', 503);
  }

  try {
    const userId = req.user?._id;
    const companyId = req.user?.company || null;

    const userSettings = await getSettingsDocument({ ownerType: 'user', ownerId: userId, user: req.user });
    const companySettings = companyId ? await getSettingsDocument({ ownerType: 'company', ownerId: companyId, user: req.user }) : null;

    return sendSuccess(res, 'Settings fetched successfully.', {
      userSettings: sanitizeSettings(userSettings),
      companySettings: sanitizeSettings(companySettings),
    }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch settings.', 500);
  }
};

const getSettingsById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Settings are unavailable.', 503);
  }

  try {
    const settings = await Settings.findById(req.params.id);
    if (!settings) {
      return sendError(res, 'Settings not found.', 404);
    }

    return sendSuccess(res, 'Settings fetched successfully.', sanitizeSettings(settings), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch settings.', 500);
  }
};

const createSettings = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Settings creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const ownerType = normalizeOwnerType(payload.ownerType || 'user');
    const ownerId = payload.owner || (ownerType === 'company' ? req.user?.company : req.user?._id);

    if (!ownerId) {
      return sendError(res, 'A valid owner is required to create settings.', 400);
    }

    const ownerExists = await ensureOwnerExists(ownerType, ownerId);
    if (!ownerExists) {
      return sendError(res, `${ownerType === 'company' ? 'Company' : 'User'} not found.`, 404);
    }

    const existing = await Settings.findOne({ ownerType, owner: ownerId });
    if (existing) {
      return sendSuccess(res, 'Settings already exist for this owner.', sanitizeSettings(existing), 200);
    }

    const settings = await Settings.create({
      ownerType,
      owner: ownerId,
      ownerTypeModel: ownerType === 'company' ? 'Company' : 'User',
      generalSettings: { ...defaultGeneralSettings, ...(payload.generalSettings || {}) },
      securitySettings: { ...defaultSecuritySettings, ...(payload.securitySettings || {}) },
      systemSettings: { ...defaultSystemSettings, ...(payload.systemSettings || {}) },
      lastUpdatedBy: req.user?._id || null,
    });

    return sendSuccess(res, 'Settings created successfully.', sanitizeSettings(settings), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create settings.', error.statusCode || 500);
  }
};

const updateSettings = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Settings update is unavailable.', 503);
  }

  try {
    const settings = await Settings.findById(req.params.id);
    if (!settings) {
      return sendError(res, 'Settings not found.', 404);
    }

    const payload = req.body || {};
    const ownerType = settings.ownerType;
    const ownerId = settings.owner;

    if (payload.owner && payload.owner !== String(ownerId) && !req.user?.role?.toLowerCase()?.includes('admin')) {
      return sendError(res, 'You are not allowed to change the settings owner.', 403);
    }

    if (payload.generalSettings && typeof payload.generalSettings === 'object') {
      settings.generalSettings = {
        ...settings.generalSettings.toObject ? settings.generalSettings.toObject() : settings.generalSettings,
        ...payload.generalSettings,
      };
    }

    if (payload.securitySettings && typeof payload.securitySettings === 'object') {
      settings.securitySettings = {
        ...settings.securitySettings.toObject ? settings.securitySettings.toObject() : settings.securitySettings,
        ...payload.securitySettings,
      };
    }

    if (payload.systemSettings && typeof payload.systemSettings === 'object') {
      settings.systemSettings = {
        ...settings.systemSettings.toObject ? settings.systemSettings.toObject() : settings.systemSettings,
        ...payload.systemSettings,
      };
    }

    if (payload.ownerType) {
      const normalizedOwnerType = normalizeOwnerType(payload.ownerType);
      settings.ownerType = normalizedOwnerType;
      settings.ownerTypeModel = normalizedOwnerType === 'company' ? 'Company' : 'User';
    }

    if (payload.owner) {
      const ownerExists = await ensureOwnerExists(settings.ownerType, payload.owner);
      if (!ownerExists) {
        return sendError(res, `${settings.ownerType === 'company' ? 'Company' : 'User'} not found.`, 404);
      }
      settings.owner = payload.owner;
    }

    settings.lastUpdatedBy = req.user?._id || settings.lastUpdatedBy;
    await settings.save();

    return sendSuccess(res, 'Settings updated successfully.', sanitizeSettings(settings), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update settings.', error.statusCode || 500);
  }
};

module.exports = {
  getSettings,
  getSettingsById,
  createSettings,
  updateSettings,
};
