const mongoose = require('mongoose');
const Customer = require('../models/Customer');
const Order = require('../models/Order');
const Sales = require('../models/Sales');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Active';

  const normalized = raw.toLowerCase();
  if (normalized === 'active') return 'Active';
  if (normalized === 'credit hold' || normalized === 'credit_hold' || normalized === 'credithold') return 'Credit Hold';
  if (normalized === 'inactive') return 'Inactive';

  return 'Active';
};

const isAdminUser = (user) => {
  const role = String(user?.role || '').trim();
  return role === 'admin' || role === 'Administrator';
};

const sanitizeCustomer = (customer) => {
  if (!customer) return null;

  const doc = customer.toObject ? customer.toObject() : customer;
  const status = normalizeStatus(doc.status);
  const customerCode = String(doc.customerCode || doc._id || '').trim();

  return {
    ...doc,
    id: customerCode,
    _id: doc._id,
    customerCode,
    company: doc.company || doc.name || '',
    companyId: doc.companyId || null,
    contactPerson: doc.contactPerson || '',
    phone: doc.phone || '',
    email: doc.email || '',
    gstin: doc.gstin || '',
    city: doc.city || '',
    state: doc.state || '',
    creditLimit: Number(doc.creditLimit || 0),
    outstanding: Number(doc.outstanding || 0),
    totalSales: Number(doc.totalSales || 0),
    lastOrder: doc.lastOrder || '-',
    status,
    notes: doc.notes || '',
  };
};

const validateCustomerPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Customer payload is required.'];
  }

  const company = String(payload.company || '').trim();
  const contactPerson = String(payload.contactPerson || '').trim();
  const phone = String(payload.phone || '').trim();
  const status = normalizeStatus(payload.status);

  if (!company) {
    errors.push('Customer company name is required.');
  }

  if (!contactPerson) {
    errors.push('Customer contact person is required.');
  }

  if (!phone) {
    errors.push('Customer phone number is required.');
  }

  if (!['Active', 'Credit Hold', 'Inactive'].includes(status)) {
    errors.push('Customer status must be Active, Credit Hold, or Inactive.');
  }

  if (payload.creditLimit !== undefined && Number(payload.creditLimit) < 0) {
    errors.push('Credit limit must be a non-negative number.');
  }

  if (payload.outstanding !== undefined && Number(payload.outstanding) < 0) {
    errors.push('Outstanding must be a non-negative number.');
  }

  if (payload.totalSales !== undefined && Number(payload.totalSales) < 0) {
    errors.push('Total sales must be a non-negative number.');
  }

  return errors;
};

const getCustomers = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Customer data is unavailable.', 503);
  }

  try {
    const customers = await Customer.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Customers fetched successfully.', customers.map(sanitizeCustomer), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch customers.', 500);
  }
};

const getCustomerById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Customer details are unavailable.', 503);
  }

  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return sendError(res, 'Customer not found.', 404);
    }

    return sendSuccess(res, 'Customer fetched successfully.', sanitizeCustomer(customer), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch customer.', 500);
  }
};

const createCustomer = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Customer creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateCustomerPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const company = String(payload.company || '').trim();
    const contactPerson = String(payload.contactPerson || '').trim();
    const phone = String(payload.phone || '').trim();
    const email = String(payload.email || '').trim().toLowerCase();
    const customerCode = String(payload.customerCode || '').trim().toUpperCase() || `CUS-${Date.now().toString().slice(-6)}`;

    const existingCode = await Customer.findOne({ customerCode });
    if (existingCode) {
      return sendError(res, 'A customer with this code already exists.', 400);
    }

    if (email) {
      const existingEmail = await Customer.findOne({ email });
      if (existingEmail) {
        return sendError(res, 'A customer with this email already exists.', 400);
      }
    }

    const customer = await Customer.create({
      customerCode,
      company,
      companyId: payload.companyId || null,
      contactPerson,
      phone,
      email,
      gstin: String(payload.gstin || '').trim().toUpperCase(),
      city: String(payload.city || '').trim(),
      state: String(payload.state || '').trim(),
      creditLimit: Number(payload.creditLimit || 0),
      outstanding: Number(payload.outstanding || 0),
      totalSales: Number(payload.totalSales || 0),
      lastOrder: String(payload.lastOrder || '-').trim() || '-',
      status: normalizeStatus(payload.status),
      notes: String(payload.notes || '').trim(),
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Customer created successfully.', sanitizeCustomer(customer), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create customer.', error.statusCode || 500);
  }
};

const updateCustomer = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Customer update is unavailable.', 503);
  }

  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return sendError(res, 'Customer not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateCustomerPayload({
      ...customer.toObject(),
      ...payload,
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.customerCode) {
      const nextCode = String(payload.customerCode).trim().toUpperCase();
      const duplicate = await Customer.findOne({ customerCode: nextCode, _id: { $ne: customer._id } });
      if (duplicate) {
        return sendError(res, 'Another customer with this code already exists.', 400);
      }
      customer.customerCode = nextCode;
    }

    if (payload.company !== undefined) customer.company = String(payload.company).trim();
    if (payload.companyId !== undefined) customer.companyId = payload.companyId || null;
    if (payload.contactPerson !== undefined) customer.contactPerson = String(payload.contactPerson).trim();
    if (payload.phone !== undefined) customer.phone = String(payload.phone).trim();
    if (payload.email !== undefined) customer.email = String(payload.email).trim().toLowerCase();
    if (payload.gstin !== undefined) customer.gstin = String(payload.gstin).trim().toUpperCase();
    if (payload.city !== undefined) customer.city = String(payload.city).trim();
    if (payload.state !== undefined) customer.state = String(payload.state).trim();
    if (payload.creditLimit !== undefined) customer.creditLimit = Number(payload.creditLimit || 0);
    if (payload.outstanding !== undefined) customer.outstanding = Number(payload.outstanding || 0);
    if (payload.totalSales !== undefined) customer.totalSales = Number(payload.totalSales || 0);
    if (payload.lastOrder !== undefined) customer.lastOrder = String(payload.lastOrder).trim() || '-';
    if (payload.status !== undefined) customer.status = normalizeStatus(payload.status);
    if (payload.notes !== undefined) customer.notes = String(payload.notes).trim();
    customer.lastUpdated = new Date();

    await customer.save();

    return sendSuccess(res, 'Customer updated successfully.', sanitizeCustomer(customer), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update customer.', error.statusCode || 500);
  }
};

const patchCustomerStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Customer status update is unavailable.', 503);
  }

  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return sendError(res, 'Customer not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can change customer status.', 403);
    }

    customer.status = normalizeStatus(req.body?.status);
    customer.lastUpdated = new Date();
    await customer.save();

    return sendSuccess(res, 'Customer status updated successfully.', sanitizeCustomer(customer), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update customer status.', error.statusCode || 500);
  }
};

const deleteCustomer = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Customer deletion is unavailable.', 503);
  }

  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return sendError(res, 'Customer not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can deactivate customers.', 403);
    }

    const orderRefs = await Order.countDocuments({ customer: customer._id });
    const salesRefs = await Sales.countDocuments({ customer: customer._id });

    if (orderRefs > 0 || salesRefs > 0) {
      customer.status = 'Inactive';
      customer.lastUpdated = new Date();
      await customer.save();
      return sendSuccess(res, 'Customer is referenced by sales/order records. It was deactivated instead of being deleted to preserve references.', sanitizeCustomer(customer), 200);
    }

    await Customer.findByIdAndDelete(customer._id);
    return sendSuccess(res, 'Customer deleted successfully.', { id: customer._id }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to delete customer.', error.statusCode || 500);
  }
};

module.exports = {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  patchCustomerStatus,
  deleteCustomer,
};
