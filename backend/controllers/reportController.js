const mongoose = require('mongoose');
const Report = require('../models/Report');
const User = require('../models/User');
const Company = require('../models/Company');
const { sendSuccess, sendError } = require('../utils/response');

const REPORT_TYPE_MAP = {
  Sales: [
    'Customer-wise Sales',
    'Product-wise Sales',
    'Monthly Revenue',
    'Outstanding Receivables',
    'Sales Returns',
    'Quotation Conversion',
  ],
  Production: [
    'Machine-wise Production',
    'Product-wise Production',
    'Planned vs Actual',
    'Machine Utilization',
    'Downtime Analysis',
    'Rejection Analysis',
  ],
  Inventory: [
    'Stock Valuation',
    'Raw Material Consumption',
    'Finished Goods Stock',
    'Low Stock Report',
    'Stock Ageing',
    'Stock Movement',
  ],
  Purchase: [
    'Supplier-wise Purchase',
    'Material-wise Purchase',
    'Purchase Price Trend',
    'Supplier Performance',
    'Outstanding Payables',
    'Purchase Returns',
  ],
  CRM: [
    'Lead Source Analysis',
    'Opportunity Pipeline',
    'Follow-up Performance',
    'Lost Opportunity Report',
    'Relationship Activity',
  ],
  Orders: [
    'Order Status Report',
    'Delayed Orders',
    'Dispatch Performance',
    'Order Completion',
    'Exception Report',
  ],
};

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Ready';

  const lower = raw.toLowerCase();
  const statusMap = {
    ready: 'Ready',
    generating: 'Generating',
    failed: 'Failed',
    draft: 'Draft',
  };

  return statusMap[lower] || 'Ready';
};

const sanitizeReport = (record) => {
  if (!record) return null;

  const doc = record.toObject ? record.toObject() : record;

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    name: doc.name || '',
    module: doc.module || 'Sales',
    reportType: doc.reportType || 'Custom Report',
    dateRange: doc.dateRange || '',
    fromDate: doc.fromDate || null,
    toDate: doc.toDate || null,
    groupBy: doc.groupBy || '',
    format: doc.format || 'PDF',
    generatedBy: doc.generatedBy || null,
    company: doc.company || null,
    rows: Number(doc.rows || 0),
    status: normalizeStatus(doc.status),
    includeSummary: doc.includeSummary !== false,
    includeDetails: doc.includeDetails !== false,
    includeCharts: doc.includeCharts !== false,
    includeInactive: Boolean(doc.includeInactive),
    remarks: doc.remarks || '',
    data: doc.data || {},
    isActive: doc.isActive !== false,
    lastUpdated: doc.lastUpdated || doc.updatedAt || null,
  };
};

const validateReportPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Report payload is required.'];
  }

  const name = String(payload.name || '').trim();
  const module = String(payload.module || '').trim();
  const reportType = String(payload.reportType || '').trim();
  const format = String(payload.format || 'PDF').trim();

  if (!name) {
    errors.push('Report name is required.');
  }

  if (!module) {
    errors.push('Report module is required.');
  }

  if (!reportType) {
    errors.push('Report type is required.');
  }

  if (payload.generatedBy && !mongoose.Types.ObjectId.isValid(String(payload.generatedBy))) {
    errors.push('GeneratedBy must be a valid ObjectId.');
  }

  if (payload.company && !mongoose.Types.ObjectId.isValid(String(payload.company))) {
    errors.push('Company must be a valid ObjectId.');
  }

  if (payload.fromDate && Number.isNaN(new Date(payload.fromDate).getTime())) {
    errors.push('From date is invalid.');
  }

  if (payload.toDate && Number.isNaN(new Date(payload.toDate).getTime())) {
    errors.push('To date is invalid.');
  }

  if (format && !['PDF', 'Excel', 'CSV', 'HTML'].includes(format)) {
    errors.push('Report format must be PDF, Excel, CSV, or HTML.');
  }

  return errors;
};

const getReports = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report data is unavailable.', 503);
  }

  try {
    const reports = await Report.find({ isActive: { $ne: false } })
      .populate('generatedBy company')
      .sort({ createdAt: -1 })
      .lean();

    return sendSuccess(res, 'Reports fetched successfully.', reports.map(sanitizeReport), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch reports.', 500);
  }
};

const getReportById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report details are unavailable.', 503);
  }

  try {
    const report = await Report.findById(req.params.id).populate('generatedBy company');
    if (!report) {
      return sendError(res, 'Report not found.', 404);
    }

    return sendSuccess(res, 'Report fetched successfully.', sanitizeReport(report), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch report.', 500);
  }
};

const getReportSummary = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report summary is unavailable.', 503);
  }

  try {
    const reports = await Report.find({ isActive: { $ne: false } }).lean();

    const summary = {
      total: reports.length,
      ready: reports.filter((item) => normalizeStatus(item.status) === 'Ready').length,
      generating: reports.filter((item) => normalizeStatus(item.status) === 'Generating').length,
      failed: reports.filter((item) => normalizeStatus(item.status) === 'Failed').length,
      draft: reports.filter((item) => normalizeStatus(item.status) === 'Draft').length,
      byModule: Object.fromEntries(
        Object.keys(REPORT_TYPE_MAP).map((moduleName) => [
          moduleName,
          reports.filter((item) => String(item.module || 'Sales') === moduleName).length,
        ])
      ),
    };

    return sendSuccess(res, 'Report summary fetched successfully.', summary, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch report summary.', 500);
  }
};

const getReportTypes = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report definitions are unavailable.', 503);
  }

  try {
    return sendSuccess(res, 'Report definitions fetched successfully.', {
      modules: Object.keys(REPORT_TYPE_MAP),
      types: REPORT_TYPE_MAP,
    }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch report definitions.', 500);
  }
};

const createReport = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report generation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateReportPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.generatedBy) {
      const user = await User.findById(payload.generatedBy);
      if (!user) {
        return sendError(res, 'Generated user not found.', 404);
      }
    }

    if (payload.company) {
      const company = await Company.findById(payload.company);
      if (!company) {
        return sendError(res, 'Company not found.', 404);
      }
    }

    const report = await Report.create({
      name: String(payload.name || '').trim(),
      module: String(payload.module || 'Sales').trim(),
      reportType: String(payload.reportType || 'Custom Report').trim(),
      dateRange: String(payload.dateRange || '').trim(),
      fromDate: payload.fromDate || null,
      toDate: payload.toDate || null,
      groupBy: String(payload.groupBy || '').trim(),
      format: String(payload.format || 'PDF').trim(),
      generatedBy: payload.generatedBy || null,
      company: payload.company || null,
      rows: Number(payload.rows || 0),
      status: normalizeStatus(payload.status),
      includeSummary: payload.includeSummary !== false,
      includeDetails: payload.includeDetails !== false,
      includeCharts: payload.includeCharts !== false,
      includeInactive: Boolean(payload.includeInactive),
      remarks: String(payload.remarks || '').trim(),
      data: payload.data || {},
      isActive: payload.isActive !== false,
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Report generated successfully.', sanitizeReport(report), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to generate report.', error.statusCode || 500);
  }
};

const updateReport = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report update is unavailable.', 503);
  }

  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return sendError(res, 'Report not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateReportPayload({
      ...report.toObject(),
      ...payload,
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.generatedBy) {
      const user = await User.findById(payload.generatedBy);
      if (!user) {
        return sendError(res, 'Generated user not found.', 404);
      }
      report.generatedBy = payload.generatedBy;
    }

    if (payload.company) {
      const company = await Company.findById(payload.company);
      if (!company) {
        return sendError(res, 'Company not found.', 404);
      }
      report.company = payload.company;
    }

    if (payload.name !== undefined) report.name = String(payload.name).trim();
    if (payload.module !== undefined) report.module = String(payload.module).trim();
    if (payload.reportType !== undefined) report.reportType = String(payload.reportType).trim();
    if (payload.dateRange !== undefined) report.dateRange = String(payload.dateRange).trim();
    if (payload.fromDate !== undefined) report.fromDate = payload.fromDate || null;
    if (payload.toDate !== undefined) report.toDate = payload.toDate || null;
    if (payload.groupBy !== undefined) report.groupBy = String(payload.groupBy).trim();
    if (payload.format !== undefined) report.format = String(payload.format).trim();
    if (payload.rows !== undefined) report.rows = Number(payload.rows || 0);
    if (payload.status !== undefined) report.status = normalizeStatus(payload.status);
    if (payload.includeSummary !== undefined) report.includeSummary = Boolean(payload.includeSummary !== false);
    if (payload.includeDetails !== undefined) report.includeDetails = Boolean(payload.includeDetails !== false);
    if (payload.includeCharts !== undefined) report.includeCharts = Boolean(payload.includeCharts !== false);
    if (payload.includeInactive !== undefined) report.includeInactive = Boolean(payload.includeInactive);
    if (payload.remarks !== undefined) report.remarks = String(payload.remarks).trim();
    if (payload.data !== undefined) report.data = payload.data || {};
    if (payload.isActive !== undefined) report.isActive = Boolean(payload.isActive !== false);

    report.lastUpdated = new Date();
    await report.save();

    return sendSuccess(res, 'Report updated successfully.', sanitizeReport(report), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update report.', error.statusCode || 500);
  }
};

const patchReportStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report status update is unavailable.', 503);
  }

  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return sendError(res, 'Report not found.', 404);
    }

    report.status = normalizeStatus(req.body?.status);
    report.lastUpdated = new Date();
    await report.save();

    return sendSuccess(res, 'Report status updated successfully.', sanitizeReport(report), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update report status.', error.statusCode || 500);
  }
};

const deleteReport = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Report deletion is unavailable.', 503);
  }

  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return sendError(res, 'Report not found.', 404);
    }

    report.isActive = false;
    report.status = 'Draft';
    report.lastUpdated = new Date();
    await report.save();

    return sendSuccess(res, 'Report deactivated successfully. This preserves historical generated report records.', sanitizeReport(report), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate report.', error.statusCode || 500);
  }
};

module.exports = {
  getReports,
  getReportById,
  getReportSummary,
  getReportTypes,
  createReport,
  updateReport,
  patchReportStatus,
  deleteReport,
};
