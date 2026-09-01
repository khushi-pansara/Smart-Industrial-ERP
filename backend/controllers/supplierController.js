const mongoose = require('mongoose');
const Supplier = require('../models/Supplier');
const Purchase = require('../models/Purchase');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'active';

  const lower = raw.toLowerCase();
  if (['active', 'inactive'].includes(lower)) return lower;
  return 'active';
};

const isAdminUser = (user) => {
  const role = String(user?.role || '').trim();
  return role === 'admin' || role === 'Administrator';
};

const sanitizeSupplier = (supplier) => {
  if (!supplier) return null;

  const doc = supplier.toObject ? supplier.toObject() : supplier;
  return {
    ...doc,
    id: doc.supplierCode || doc._id,
    _id: doc._id,
    name: doc.name || doc.companyName || 'Supplier',
    companyName: doc.companyName || doc.name || 'Supplier',
    contactPerson: doc.contactPerson || '',
    mobile: doc.mobile || doc.phone || '',
    phone: doc.phone || doc.mobile || '',
    email: doc.email || '',
    gstin: doc.gstin || '',
    city: doc.city || '',
    state: doc.state || '',
    materials: doc.materials || '',
    paymentTerms: doc.paymentTerms || '30 Days',
    creditDays: Number(doc.creditDays || 30),
    totalPurchases: Number(doc.totalPurchases || 0),
    outstanding: Number(doc.outstanding || 0),
    lastPurchase: doc.lastPurchase || '',
    status: normalizeStatus(doc.status),
  };
};

const validateSupplierPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Supplier payload is required.'];
  }

  const companyName = String(payload.companyName || payload.name || '').trim();
  const contactPerson = String(payload.contactPerson || '').trim();
  const mobile = String(payload.mobile || payload.phone || '').trim();
  const status = normalizeStatus(payload.status);

  if (!companyName) {
    errors.push('Supplier company name is required.');
  }

  if (!contactPerson) {
    errors.push('Supplier contact person is required.');
  }

  if (!mobile) {
    errors.push('Supplier mobile number is required.');
  }

  if (!['active', 'inactive'].includes(status)) {
    errors.push('Status must be active or inactive.');
  }

  if (payload.creditDays !== undefined && Number(payload.creditDays) < 0) {
    errors.push('Credit days must be a non-negative number.');
  }

  if (payload.totalPurchases !== undefined && Number(payload.totalPurchases) < 0) {
    errors.push('Total purchases must be a non-negative number.');
  }

  if (payload.outstanding !== undefined && Number(payload.outstanding) < 0) {
    errors.push('Outstanding amount must be a non-negative number.');
  }

  return errors;
};

const getSuppliers = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Supplier data is unavailable.', 503);
  }

  try {
    const suppliers = await Supplier.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Suppliers fetched successfully.', suppliers.map(sanitizeSupplier), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch suppliers.', 500);
  }
};

const getSupplierById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Supplier details are unavailable.', 503);
  }

  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) {
      return sendError(res, 'Supplier not found.', 404);
    }

    return sendSuccess(res, 'Supplier fetched successfully.', sanitizeSupplier(supplier), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch supplier.', 500);
  }
};

const createSupplier = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Supplier creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateSupplierPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const companyName = String(payload.companyName || payload.name || '').trim();
    const supplierCode = String(payload.supplierCode || '').trim();
    const email = String(payload.email || '').trim().toLowerCase();

    const existingCode = supplierCode ? await Supplier.findOne({ supplierCode: supplierCode.toUpperCase() }) : null;
    if (existingCode) {
      return sendError(res, 'A supplier with this code already exists.', 400);
    }

    const existingEmail = email ? await Supplier.findOne({ email }) : null;
    if (existingEmail) {
      return sendError(res, 'A supplier with this email already exists.', 400);
    }

    const supplier = await Supplier.create({
      name: companyName,
      supplierCode: supplierCode || `SUP-${Date.now().toString().slice(-6)}`,
      companyName,
      contactPerson: String(payload.contactPerson || '').trim(),
      mobile: String(payload.mobile || payload.phone || '').trim(),
      phone: String(payload.phone || payload.mobile || '').trim(),
      email,
      gstin: String(payload.gstin || '').trim().toUpperCase(),
      city: String(payload.city || '').trim(),
      state: String(payload.state || '').trim(),
      materials: String(payload.materials || '').trim(),
      paymentTerms: String(payload.paymentTerms || '30 Days').trim(),
      creditDays: Number(payload.creditDays || 30),
      totalPurchases: Number(payload.totalPurchases || 0),
      outstanding: Number(payload.outstanding || 0),
      lastPurchase: String(payload.lastPurchase || '').trim(),
      company: payload.company || null,
      status: normalizeStatus(payload.status),
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Supplier created successfully.', sanitizeSupplier(supplier), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create supplier.', error.statusCode || 500);
  }
};

const updateSupplier = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Supplier update is unavailable.', 503);
  }

  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) {
      return sendError(res, 'Supplier not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateSupplierPayload({
      ...supplier.toObject(),
      ...payload,
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.companyName || payload.name) {
      const nextCompanyName = String(payload.companyName || payload.name).trim();
      supplier.companyName = nextCompanyName;
      supplier.name = nextCompanyName;
    }

    if (payload.supplierCode) {
      const nextCode = String(payload.supplierCode).trim().toUpperCase();
      const existingCode = await Supplier.findOne({ supplierCode: nextCode, _id: { $ne: supplier._id } });
      if (existingCode) {
        return sendError(res, 'Another supplier with this code already exists.', 400);
      }
      supplier.supplierCode = nextCode;
    }

    if (payload.contactPerson !== undefined) supplier.contactPerson = String(payload.contactPerson).trim();
    if (payload.mobile !== undefined) supplier.mobile = String(payload.mobile).trim();
    if (payload.phone !== undefined) supplier.phone = String(payload.phone).trim();
    if (payload.email !== undefined) supplier.email = String(payload.email).trim().toLowerCase();
    if (payload.gstin !== undefined) supplier.gstin = String(payload.gstin).trim().toUpperCase();
    if (payload.city !== undefined) supplier.city = String(payload.city).trim();
    if (payload.state !== undefined) supplier.state = String(payload.state).trim();
    if (payload.materials !== undefined) supplier.materials = String(payload.materials).trim();
    if (payload.paymentTerms !== undefined) supplier.paymentTerms = String(payload.paymentTerms).trim();
    if (payload.creditDays !== undefined) supplier.creditDays = Number(payload.creditDays || 0);
    if (payload.totalPurchases !== undefined) supplier.totalPurchases = Number(payload.totalPurchases || 0);
    if (payload.outstanding !== undefined) supplier.outstanding = Number(payload.outstanding || 0);
    if (payload.lastPurchase !== undefined) supplier.lastPurchase = String(payload.lastPurchase).trim();
    if (payload.company !== undefined) supplier.company = payload.company || null;
    if (payload.status !== undefined) supplier.status = normalizeStatus(payload.status);
    supplier.lastUpdated = new Date();

    await supplier.save();

    return sendSuccess(res, 'Supplier updated successfully.', sanitizeSupplier(supplier), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update supplier.', error.statusCode || 500);
  }
};

const patchSupplierStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Supplier status update is unavailable.', 503);
  }

  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) {
      return sendError(res, 'Supplier not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can change supplier status.', 403);
    }

    supplier.status = normalizeStatus(req.body?.status);
    supplier.lastUpdated = new Date();
    await supplier.save();

    return sendSuccess(res, 'Supplier status updated successfully.', sanitizeSupplier(supplier), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update supplier status.', error.statusCode || 500);
  }
};

const deleteSupplier = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Supplier deletion is unavailable.', 503);
  }

  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) {
      return sendError(res, 'Supplier not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can deactivate suppliers.', 403);
    }

    const purchaseRefs = await Purchase.countDocuments({ supplier: supplier._id });
    if (purchaseRefs > 0) {
      supplier.status = 'inactive';
      supplier.lastUpdated = new Date();
      await supplier.save();
      return sendSuccess(res, 'Supplier is in use by purchase records. It was deactivated instead of being deleted to preserve references.', sanitizeSupplier(supplier), 200);
    }

    await Supplier.findByIdAndDelete(supplier._id);
    return sendSuccess(res, 'Supplier deleted successfully.', { id: supplier._id }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to delete supplier.', error.statusCode || 500);
  }
};

module.exports = {
  getSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  patchSupplierStatus,
  deleteSupplier,
};
