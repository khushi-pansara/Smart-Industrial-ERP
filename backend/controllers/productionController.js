const mongoose = require('mongoose');
const Production = require('../models/Production');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Planned';

  const lower = raw.toLowerCase();
  const statusMap = {
    draft: 'Draft',
    pending: 'Pending',
    planned: 'Planned',
    waitingallocation: 'Waiting Allocation',
    waiting_allocation: 'Waiting Allocation',
    allocated: 'Allocated',
    running: 'Running',
    paused: 'Paused',
    onhold: 'On Hold',
    readyforquality: 'Ready for Quality',
    ready_for_quality: 'Ready for Quality',
    completed: 'Completed',
    accepted: 'Accepted',
    rework: 'Rework',
    rejected: 'Rejected',
    delayed: 'Delayed',
    cancelled: 'Cancelled',
  };

  return statusMap[lower] || 'Planned';
};

const normalizePriority = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Normal';

  const lower = raw.toLowerCase();
  const priorityMap = {
    normal: 'Normal',
    high: 'High',
    urgent: 'Urgent',
    critical: 'Critical',
  };

  return priorityMap[lower] || 'Normal';
};

const normalizeQualityStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Pending';

  const lower = raw.toLowerCase();
  const qualityMap = {
    pending: 'Pending',
    accepted: 'Accepted',
    rework: 'Rework',
    rejected: 'Rejected',
  };

  return qualityMap[lower] || 'Pending';
};

const sanitizeProduction = (entry) => {
  if (!entry) return null;

  const doc = entry.toObject ? entry.toObject() : entry;

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    productionNumber: doc.productionNumber || '',
    order: doc.order || null,
    orderNumber: doc.orderNumber || '',
    customer: doc.customer || null,
    customerName: doc.customerName || '',
    product: doc.product || null,
    productName: doc.productName || '',
    material: doc.material || '',
    category: doc.category || '',
    plannedQuantity: Number(doc.plannedQuantity || 0),
    producedQuantity: Number(doc.producedQuantity || 0),
    rejectedQuantity: Number(doc.rejectedQuantity || 0),
    reworkQuantity: Number(doc.reworkQuantity || 0),
    acceptedQuantity: Number(doc.acceptedQuantity || 0),
    unit: doc.unit || 'KG',
    machine: doc.machine || '',
    operator: doc.operator || '',
    shift: doc.shift || 'Shift 1',
    priority: normalizePriority(doc.priority),
    status: normalizeStatus(doc.status),
    qualityStatus: normalizeQualityStatus(doc.qualityStatus),
    productionDate: doc.productionDate || null,
    startDate: doc.startDate || null,
    endDate: doc.endDate || null,
    expectedCompletion: doc.expectedCompletion || '',
    efficiency: Number(doc.efficiency || 0),
    downtimeMinutes: Number(doc.downtimeMinutes || 0),
    notes: doc.notes || '',
    remarks: doc.remarks || '',
    company: doc.company || null,
    createdBy: doc.createdBy || null,
    isActive: doc.isActive !== false,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    lastUpdated: doc.lastUpdated || doc.updatedAt || null,
  };
};

const validateProductionPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Production payload is required.'];
  }

  const product = payload.product;
  const productionNumber = String(payload.productionNumber || '').trim();
  const plannedQuantity = Number(payload.plannedQuantity ?? 0);
  const producedQuantity = Number(payload.producedQuantity ?? 0);
  const rejectedQuantity = Number(payload.rejectedQuantity ?? 0);
  const reworkQuantity = Number(payload.reworkQuantity ?? 0);
  const acceptedQuantity = Number(payload.acceptedQuantity ?? 0);

  if (!productionNumber) {
    errors.push('Production number is required.');
  }

  if (!product || !mongoose.Types.ObjectId.isValid(String(product))) {
    errors.push('Product is required and must be a valid product reference.');
  }

  if (Number.isNaN(plannedQuantity) || plannedQuantity < 0) {
    errors.push('Planned quantity must be a valid non-negative number.');
  }

  if (Number.isNaN(producedQuantity) || producedQuantity < 0) {
    errors.push('Produced quantity must be a valid non-negative number.');
  }

  if (Number.isNaN(rejectedQuantity) || rejectedQuantity < 0) {
    errors.push('Rejected quantity must be a valid non-negative number.');
  }

  if (Number.isNaN(reworkQuantity) || reworkQuantity < 0) {
    errors.push('Rework quantity must be a valid non-negative number.');
  }

  if (Number.isNaN(acceptedQuantity) || acceptedQuantity < 0) {
    errors.push('Accepted quantity must be a valid non-negative number.');
  }

  return errors;
};

const getProductions = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Production data is unavailable.', 503);
  }

  try {
    const productions = await Production.find({ isActive: { $ne: false } })
      .populate('product order customer company createdBy')
      .sort({ createdAt: -1 })
      .lean();

    return sendSuccess(res, 'Production records fetched successfully.', productions.map(sanitizeProduction), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch production records.', 500);
  }
};

const getProductionById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Production details are unavailable.', 503);
  }

  try {
    const production = await Production.findById(req.params.id).populate('product order customer company createdBy');
    if (!production) {
      return sendError(res, 'Production record not found.', 404);
    }

    return sendSuccess(res, 'Production record fetched successfully.', sanitizeProduction(production), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch production record.', 500);
  }
};

const getProductionSummary = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Production summary is unavailable.', 503);
  }

  try {
    const productions = await Production.find({ isActive: { $ne: false } }).lean();

    const summary = {
      total: productions.length,
      planned: productions.filter((entry) => normalizeStatus(entry.status) === 'Planned').length,
      running: productions.filter((entry) => normalizeStatus(entry.status) === 'Running').length,
      paused: productions.filter((entry) => ['Paused', 'On Hold'].includes(normalizeStatus(entry.status))).length,
      readyForQuality: productions.filter((entry) => normalizeStatus(entry.status) === 'Ready for Quality').length,
      completed: productions.filter((entry) => ['Completed', 'Accepted', 'Rework', 'Rejected'].includes(normalizeStatus(entry.status))).length,
      produced: productions.reduce((sum, entry) => sum + Number(entry.producedQuantity || 0), 0),
      rejected: productions.reduce((sum, entry) => sum + Number(entry.rejectedQuantity || 0), 0),
    };

    return sendSuccess(res, 'Production summary fetched successfully.', summary, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch production summary.', 500);
  }
};

const createProduction = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Production creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateProductionPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const product = await Product.findById(payload.product);
    if (!product) {
      return sendError(res, 'Product not found.', 404);
    }

    if (payload.order && !mongoose.Types.ObjectId.isValid(String(payload.order))) {
      return sendError(res, 'Order reference must be a valid ObjectId.', 400);
    }

    if (payload.customer && !mongoose.Types.ObjectId.isValid(String(payload.customer))) {
      return sendError(res, 'Customer reference must be a valid ObjectId.', 400);
    }

    const productionNumber = String(payload.productionNumber || '').trim();
    const existing = await Production.findOne({ productionNumber: productionNumber.toUpperCase() });
    if (existing) {
      return sendError(res, 'A production record with this production number already exists.', 400);
    }

    const production = await Production.create({
      productionNumber: productionNumber || `PR-${Date.now().toString().slice(-6)}`,
      order: payload.order || null,
      orderNumber: String(payload.orderNumber || '').trim().toUpperCase(),
      customer: payload.customer || null,
      customerName: String(payload.customerName || '').trim(),
      product: payload.product,
      productName: String(payload.productName || product.name || '').trim(),
      material: String(payload.material || '').trim(),
      category: String(payload.category || '').trim(),
      plannedQuantity: Number(payload.plannedQuantity || 0),
      producedQuantity: Number(payload.producedQuantity || 0),
      rejectedQuantity: Number(payload.rejectedQuantity || 0),
      reworkQuantity: Number(payload.reworkQuantity || 0),
      acceptedQuantity: Number(payload.acceptedQuantity || 0),
      unit: String(payload.unit || 'KG').trim(),
      machine: String(payload.machine || '').trim(),
      operator: String(payload.operator || '').trim(),
      shift: String(payload.shift || 'Shift 1').trim(),
      priority: normalizePriority(payload.priority),
      status: normalizeStatus(payload.status),
      qualityStatus: normalizeQualityStatus(payload.qualityStatus),
      productionDate: payload.productionDate || null,
      startDate: payload.startDate || null,
      endDate: payload.endDate || null,
      expectedCompletion: String(payload.expectedCompletion || '').trim(),
      efficiency: Number(payload.efficiency || 0),
      downtimeMinutes: Number(payload.downtimeMinutes || 0),
      notes: String(payload.notes || '').trim(),
      remarks: String(payload.remarks || '').trim(),
      company: payload.company || null,
      createdBy: payload.createdBy || req.user?._id || null,
      lastUpdated: new Date(),
      isActive: payload.isActive !== false,
    });

    return sendSuccess(res, 'Production record created successfully.', sanitizeProduction(production), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create production record.', error.statusCode || 500);
  }
};

const updateProduction = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Production update is unavailable.', 503);
  }

  try {
    const production = await Production.findById(req.params.id);
    if (!production) {
      return sendError(res, 'Production record not found.', 404);
    }

    const payload = req.body || {};

    if (payload.product) {
      const productExists = await Product.findById(payload.product);
      if (!productExists) {
        return sendError(res, 'Product not found.', 404);
      }
      production.product = payload.product;
    }

    if (payload.order && !mongoose.Types.ObjectId.isValid(String(payload.order))) {
      return sendError(res, 'Order reference must be a valid ObjectId.', 400);
    }

    if (payload.customer && !mongoose.Types.ObjectId.isValid(String(payload.customer))) {
      return sendError(res, 'Customer reference must be a valid ObjectId.', 400);
    }

    if (payload.productionNumber) {
      const nextNumber = String(payload.productionNumber).trim().toUpperCase();
      const duplicate = await Production.findOne({ productionNumber: nextNumber, _id: { $ne: production._id } });
      if (duplicate) {
        return sendError(res, 'Another production record with this production number already exists.', 400);
      }
      production.productionNumber = nextNumber;
    }

    if (payload.orderNumber !== undefined) production.orderNumber = String(payload.orderNumber).trim().toUpperCase();
    if (payload.customerName !== undefined) production.customerName = String(payload.customerName).trim();
    if (payload.productName !== undefined) production.productName = String(payload.productName).trim();
    if (payload.material !== undefined) production.material = String(payload.material).trim();
    if (payload.category !== undefined) production.category = String(payload.category).trim();
    if (payload.plannedQuantity !== undefined) production.plannedQuantity = Number(payload.plannedQuantity || 0);
    if (payload.producedQuantity !== undefined) production.producedQuantity = Number(payload.producedQuantity || 0);
    if (payload.rejectedQuantity !== undefined) production.rejectedQuantity = Number(payload.rejectedQuantity || 0);
    if (payload.reworkQuantity !== undefined) production.reworkQuantity = Number(payload.reworkQuantity || 0);
    if (payload.acceptedQuantity !== undefined) production.acceptedQuantity = Number(payload.acceptedQuantity || 0);
    if (payload.unit !== undefined) production.unit = String(payload.unit).trim();
    if (payload.machine !== undefined) production.machine = String(payload.machine).trim();
    if (payload.operator !== undefined) production.operator = String(payload.operator).trim();
    if (payload.shift !== undefined) production.shift = String(payload.shift).trim();
    if (payload.priority !== undefined) production.priority = normalizePriority(payload.priority);
    if (payload.status !== undefined) production.status = normalizeStatus(payload.status);
    if (payload.qualityStatus !== undefined) production.qualityStatus = normalizeQualityStatus(payload.qualityStatus);
    if (payload.productionDate !== undefined) production.productionDate = payload.productionDate || null;
    if (payload.startDate !== undefined) production.startDate = payload.startDate || null;
    if (payload.endDate !== undefined) production.endDate = payload.endDate || null;
    if (payload.expectedCompletion !== undefined) production.expectedCompletion = String(payload.expectedCompletion).trim();
    if (payload.efficiency !== undefined) production.efficiency = Number(payload.efficiency || 0);
    if (payload.downtimeMinutes !== undefined) production.downtimeMinutes = Number(payload.downtimeMinutes || 0);
    if (payload.notes !== undefined) production.notes = String(payload.notes).trim();
    if (payload.remarks !== undefined) production.remarks = String(payload.remarks).trim();
    if (payload.order !== undefined) production.order = payload.order || null;
    if (payload.customer !== undefined) production.customer = payload.customer || null;
    if (payload.company !== undefined) production.company = payload.company || null;
    if (payload.createdBy !== undefined) production.createdBy = payload.createdBy || null;
    if (payload.isActive !== undefined) production.isActive = Boolean(payload.isActive !== false);

    production.lastUpdated = new Date();
    await production.save();

    return sendSuccess(res, 'Production record updated successfully.', sanitizeProduction(production), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update production record.', error.statusCode || 500);
  }
};

const patchProductionStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Production status update is unavailable.', 503);
  }

  try {
    const production = await Production.findById(req.params.id);
    if (!production) {
      return sendError(res, 'Production record not found.', 404);
    }

    const { status, qualityStatus } = req.body || {};
    if (status) production.status = normalizeStatus(status);
    if (qualityStatus) production.qualityStatus = normalizeQualityStatus(qualityStatus);
    production.lastUpdated = new Date();
    await production.save();

    return sendSuccess(res, 'Production status updated successfully.', sanitizeProduction(production), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update production status.', error.statusCode || 500);
  }
};

const deleteProduction = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Production deletion is unavailable.', 503);
  }

  try {
    const production = await Production.findById(req.params.id);
    if (!production) {
      return sendError(res, 'Production record not found.', 404);
    }

    production.isActive = false;
    production.status = 'Cancelled';
    production.lastUpdated = new Date();
    await production.save();

    return sendSuccess(res, 'Production record deactivated successfully. This is a safe soft-delete to preserve references.', sanitizeProduction(production), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate production record.', error.statusCode || 500);
  }
};

module.exports = {
  getProductions,
  getProductionById,
  getProductionSummary,
  createProduction,
  updateProduction,
  patchProductionStatus,
  deleteProduction,
};
