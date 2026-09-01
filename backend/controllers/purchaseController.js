const mongoose = require('mongoose');
const Purchase = require('../models/Purchase');
const PurchaseItem = require('../models/PurchaseItem');
const Supplier = require('../models/Supplier');
const Product = require('../models/Product');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value, type = 'poStatus') => {
  const raw = String(value || '').trim();
  if (!raw) {
    return type === 'poStatus' ? 'Draft' : 'Pending';
  }

  const lower = raw.toLowerCase();

  if (type === 'poStatus') {
    const map = {
      draft: 'Draft',
      pendingapproval: 'Pending Approval',
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      rejected: 'Rejected',
      cancelled: 'Cancelled',
    };
    return map[lower] || 'Draft';
  }

  const map = {
    pending: 'Pending',
    intransit: 'In Transit',
    in_transit: 'In Transit',
    received: 'Received',
    partial: 'Partial',
    delayed: 'Delayed',
  };
  return map[lower] || 'Pending';
};

const normalizePaymentStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Unpaid';

  const lower = raw.toLowerCase();
  const map = {
    unpaid: 'Unpaid',
    pending: 'Pending',
    partiallypaid: 'Partially Paid',
    partially_paid: 'Partially Paid',
    paid: 'Paid',
    overdue: 'Overdue',
  };

  return map[lower] || 'Unpaid';
};

const sanitizePurchase = (record) => {
  if (!record) return null;

  const doc = record.toObject ? record.toObject() : record;
  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    purchaseNumber: doc.purchaseNumber || '',
    supplier: doc.supplier || null,
    supplierName: doc.supplierName || '',
    material: doc.material || '',
    quantity: Number(doc.quantity || 0),
    unit: doc.unit || 'KG',
    rate: Number(doc.rate || 0),
    subtotal: Number(doc.subtotal || 0),
    taxPercent: Number(doc.taxPercent || 18),
    taxAmount: Number(doc.taxAmount || 0),
    total: Number(doc.total || 0),
    orderDate: doc.orderDate || null,
    expectedDate: doc.expectedDate || null,
    paymentTerms: doc.paymentTerms || '30 Days',
    poStatus: normalizeStatus(doc.poStatus, 'poStatus'),
    deliveryStatus: normalizeStatus(doc.deliveryStatus, 'deliveryStatus'),
    paymentStatus: normalizePaymentStatus(doc.paymentStatus),
    remarks: doc.remarks || '',
    company: doc.company || null,
    createdBy: doc.createdBy || null,
    isActive: doc.isActive !== false,
    lastUpdated: doc.lastUpdated || doc.updatedAt || null,
  };
};

const validatePurchasePayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Purchase payload is required.'];
  }

  const purchaseNumber = String(payload.purchaseNumber || '').trim();
  const supplier = payload.supplier;
  const quantity = Number(payload.quantity ?? 0);
  const rate = Number(payload.rate ?? 0);
  const total = Number(payload.total ?? 0);

  if (!purchaseNumber) {
    errors.push('Purchase number is required.');
  }

  if (!supplier || !mongoose.Types.ObjectId.isValid(String(supplier))) {
    errors.push('Supplier is required and must be a valid supplier reference.');
  }

  if (Number.isNaN(quantity) || quantity < 0) {
    errors.push('Quantity must be a valid non-negative number.');
  }

  if (Number.isNaN(rate) || rate < 0) {
    errors.push('Rate must be a valid non-negative number.');
  }

  if (Number.isNaN(total) || total < 0) {
    errors.push('Total amount must be a valid non-negative number.');
  }

  return errors;
};

const getPurchases = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Purchase data is unavailable.', 503);
  }

  try {
    const purchases = await Purchase.find({ isActive: { $ne: false } })
      .populate('supplier company createdBy')
      .sort({ createdAt: -1 })
      .lean();

    return sendSuccess(res, 'Purchases fetched successfully.', purchases.map(sanitizePurchase), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch purchases.', 500);
  }
};

const getPurchaseById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Purchase details are unavailable.', 503);
  }

  try {
    const purchase = await Purchase.findById(req.params.id).populate('supplier company createdBy');
    if (!purchase) {
      return sendError(res, 'Purchase record not found.', 404);
    }

    return sendSuccess(res, 'Purchase fetched successfully.', sanitizePurchase(purchase), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch purchase.', 500);
  }
};

const getPurchaseSummary = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Purchase summary is unavailable.', 503);
  }

  try {
    const purchases = await Purchase.find({ isActive: { $ne: false } }).lean();

    const summary = {
      total: purchases.length,
      openOrders: purchases.filter((purchase) => normalizeStatus(purchase.poStatus, 'poStatus') !== 'Approved' && purchase.isActive !== false).length,
      receivedOrders: purchases.filter((purchase) => normalizeStatus(purchase.deliveryStatus, 'deliveryStatus') === 'Received').length,
      pendingPayments: purchases.filter((purchase) => normalizePaymentStatus(purchase.paymentStatus) !== 'Paid').length,
      totalPurchaseValue: purchases.reduce((sum, purchase) => sum + Number(purchase.total || 0), 0),
    };

    return sendSuccess(res, 'Purchase summary fetched successfully.', summary, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch purchase summary.', 500);
  }
};

const createPurchase = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Purchase creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validatePurchasePayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const supplier = await Supplier.findById(payload.supplier);
    if (!supplier) {
      return sendError(res, 'Supplier not found.', 404);
    }

    const purchaseNumber = String(payload.purchaseNumber || '').trim();
    const existing = await Purchase.findOne({ purchaseNumber: purchaseNumber.toUpperCase() });
    if (existing) {
      return sendError(res, 'A purchase with this purchase number already exists.', 400);
    }

    const quantity = Number(payload.quantity || 0);
    const rate = Number(payload.rate || 0);
    const subtotal = quantity * rate;
    const taxPercent = Number(payload.taxPercent || 18);
    const taxAmount = subtotal * (taxPercent / 100);
    const total = subtotal + taxAmount;

    const purchase = await Purchase.create({
      purchaseNumber: purchaseNumber || `PO-${Date.now().toString().slice(-6)}`,
      supplier: payload.supplier,
      supplierName: String(payload.supplierName || supplier.companyName || supplier.name || '').trim(),
      material: String(payload.material || '').trim(),
      quantity,
      unit: String(payload.unit || 'KG').trim(),
      rate,
      subtotal,
      taxPercent,
      taxAmount,
      total,
      orderDate: payload.orderDate || null,
      expectedDate: payload.expectedDate || null,
      paymentTerms: String(payload.paymentTerms || '30 Days').trim(),
      poStatus: normalizeStatus(payload.poStatus, 'poStatus'),
      deliveryStatus: normalizeStatus(payload.deliveryStatus, 'deliveryStatus'),
      paymentStatus: normalizePaymentStatus(payload.paymentStatus),
      remarks: String(payload.remarks || '').trim(),
      company: payload.company || null,
      createdBy: payload.createdBy || req.user?._id || null,
      lastUpdated: new Date(),
      isActive: payload.isActive !== false,
    });

    return sendSuccess(res, 'Purchase created successfully.', sanitizePurchase(purchase), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create purchase.', error.statusCode || 500);
  }
};

const updatePurchase = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Purchase update is unavailable.', 503);
  }

  try {
    const purchase = await Purchase.findById(req.params.id);
    if (!purchase) {
      return sendError(res, 'Purchase not found.', 404);
    }

    const payload = req.body || {};

    if (payload.supplier) {
      const supplierExists = await Supplier.findById(payload.supplier);
      if (!supplierExists) {
        return sendError(res, 'Supplier not found.', 404);
      }
      purchase.supplier = payload.supplier;
    }

    if (payload.purchaseNumber) {
      const nextNumber = String(payload.purchaseNumber).trim().toUpperCase();
      const duplicate = await Purchase.findOne({ purchaseNumber: nextNumber, _id: { $ne: purchase._id } });
      if (duplicate) {
        return sendError(res, 'Another purchase record with this purchase number already exists.', 400);
      }
      purchase.purchaseNumber = nextNumber;
    }

    if (payload.supplierName !== undefined) purchase.supplierName = String(payload.supplierName).trim();
    if (payload.material !== undefined) purchase.material = String(payload.material).trim();
    if (payload.quantity !== undefined) purchase.quantity = Number(payload.quantity || 0);
    if (payload.unit !== undefined) purchase.unit = String(payload.unit).trim();
    if (payload.rate !== undefined) purchase.rate = Number(payload.rate || 0);
    if (payload.taxPercent !== undefined) purchase.taxPercent = Number(payload.taxPercent || 0);
    if (payload.orderDate !== undefined) purchase.orderDate = payload.orderDate || null;
    if (payload.expectedDate !== undefined) purchase.expectedDate = payload.expectedDate || null;
    if (payload.paymentTerms !== undefined) purchase.paymentTerms = String(payload.paymentTerms).trim();
    if (payload.poStatus !== undefined) purchase.poStatus = normalizeStatus(payload.poStatus, 'poStatus');
    if (payload.deliveryStatus !== undefined) purchase.deliveryStatus = normalizeStatus(payload.deliveryStatus, 'deliveryStatus');
    if (payload.paymentStatus !== undefined) purchase.paymentStatus = normalizePaymentStatus(payload.paymentStatus);
    if (payload.remarks !== undefined) purchase.remarks = String(payload.remarks).trim();
    if (payload.company !== undefined) purchase.company = payload.company || null;
    if (payload.createdBy !== undefined) purchase.createdBy = payload.createdBy || null;
    if (payload.isActive !== undefined) purchase.isActive = Boolean(payload.isActive !== false);

    const subtotal = Number(purchase.quantity || 0) * Number(purchase.rate || 0);
    const taxAmount = subtotal * (Number(purchase.taxPercent || 0) / 100);
    purchase.subtotal = subtotal;
    purchase.taxAmount = taxAmount;
    purchase.total = subtotal + taxAmount;
    purchase.lastUpdated = new Date();

    await purchase.save();

    return sendSuccess(res, 'Purchase updated successfully.', sanitizePurchase(purchase), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update purchase.', error.statusCode || 500);
  }
};

const patchPurchaseStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Purchase status update is unavailable.', 503);
  }

  try {
    const purchase = await Purchase.findById(req.params.id);
    if (!purchase) {
      return sendError(res, 'Purchase not found.', 404);
    }

    const { poStatus, deliveryStatus, paymentStatus } = req.body || {};
    if (poStatus) purchase.poStatus = normalizeStatus(poStatus, 'poStatus');
    if (deliveryStatus) purchase.deliveryStatus = normalizeStatus(deliveryStatus, 'deliveryStatus');
    if (paymentStatus) purchase.paymentStatus = normalizePaymentStatus(paymentStatus);
    purchase.lastUpdated = new Date();
    await purchase.save();

    return sendSuccess(res, 'Purchase status updated successfully.', sanitizePurchase(purchase), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update purchase status.', error.statusCode || 500);
  }
};

const deletePurchase = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Purchase deletion is unavailable.', 503);
  }

  try {
    const purchase = await Purchase.findById(req.params.id);
    if (!purchase) {
      return sendError(res, 'Purchase not found.', 404);
    }

    purchase.isActive = false;
    purchase.poStatus = 'Cancelled';
    purchase.lastUpdated = new Date();
    await purchase.save();

    return sendSuccess(res, 'Purchase deactivated successfully. This is a safe soft-delete to preserve references.', sanitizePurchase(purchase), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate purchase.', error.statusCode || 500);
  }
};

module.exports = {
  getPurchases,
  getPurchaseById,
  getPurchaseSummary,
  createPurchase,
  updatePurchase,
  patchPurchaseStatus,
  deletePurchase,
};
