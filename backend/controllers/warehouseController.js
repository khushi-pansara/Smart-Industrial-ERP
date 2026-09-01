const mongoose = require('mongoose');
const Warehouse = require('../models/Warehouse');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Active';

  const lower = raw.toLowerCase();
  if (lower === 'inactive') return 'Inactive';
  if (lower === 'planned') return 'Planned';
  return 'Active';
};

const normalizeType = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Warehouse';

  return raw;
};

const sanitizeWarehouse = (warehouse) => {
  if (!warehouse) return null;

  const doc = warehouse.toObject ? warehouse.toObject() : warehouse;

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    name: doc.name || '',
    code: doc.code || '',
    type: normalizeType(doc.type),
    status: normalizeStatus(doc.status),
    primary: Boolean(doc.primary),
    address: doc.address || doc.addressLine1 || '',
    addressLine1: doc.addressLine1 || doc.address || '',
    addressLine2: doc.addressLine2 || '',
    city: doc.city || '',
    state: doc.state || '',
    postalCode: doc.postalCode || '',
    country: doc.country || 'India',
    manager: doc.manager || '',
    contact: doc.contact || '',
    email: doc.email || '',
    employees: Number(doc.employees || 0),
    machines: Number(doc.machines || 0),
    warehouses: Number(doc.warehouses || 0),
    departments: Array.isArray(doc.departments) ? doc.departments : [],
    operations: Array.isArray(doc.operations) ? doc.operations : [],
    company: doc.company || null,
    location: doc.location || '',
    createdAtText: doc.createdAtText || (doc.createdAt ? new Date(doc.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : ''),
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    lastUpdated: doc.lastUpdated || null,
  };
};

const getWarehouses = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Warehouse data is unavailable.', 503);
  }

  try {
    const warehouses = await Warehouse.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Warehouses fetched successfully.', warehouses.map(sanitizeWarehouse), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch warehouses.', 500);
  }
};

const getWarehouseById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Warehouse details are unavailable.', 503);
  }

  try {
    const warehouse = await Warehouse.findById(req.params.id);
    if (!warehouse) {
      return sendError(res, 'Warehouse not found.', 404);
    }

    return sendSuccess(res, 'Warehouse fetched successfully.', sanitizeWarehouse(warehouse), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch warehouse.', 500);
  }
};

const createWarehouse = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Warehouse creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const name = String(payload.name || '').trim();
    const code = String(payload.code || '').trim();

    if (!name) {
      return sendError(res, 'Warehouse name is required.', 400);
    }

    if (!code) {
      return sendError(res, 'Warehouse code is required.', 400);
    }

    const existingCode = await Warehouse.findOne({ code: code.toUpperCase() });
    if (existingCode) {
      return sendError(res, 'A warehouse with this code already exists.', 400);
    }

    const warehouse = await Warehouse.create({
      name,
      code: code.toUpperCase(),
      type: normalizeType(payload.type),
      status: normalizeStatus(payload.status),
      primary: Boolean(payload.primary),
      address: payload.address || payload.addressLine1 || '',
      addressLine1: payload.addressLine1 || payload.address || '',
      addressLine2: payload.addressLine2 || '',
      city: payload.city || '',
      state: payload.state || '',
      postalCode: payload.postalCode || '',
      country: payload.country || 'India',
      manager: payload.manager || '',
      contact: payload.contact || '',
      email: payload.email || '',
      employees: Number(payload.employees || 0),
      machines: Number(payload.machines || 0),
      warehouses: Number(payload.warehouses || 0),
      departments: Array.isArray(payload.departments) ? payload.departments : [],
      operations: Array.isArray(payload.operations) ? payload.operations : [],
      company: payload.company || null,
      location: payload.location || '',
      createdAtText: payload.createdAtText || payload.createdAt || '',
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Warehouse created successfully.', sanitizeWarehouse(warehouse), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create warehouse.', error.statusCode || 500);
  }
};

const updateWarehouse = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Warehouse update is unavailable.', 503);
  }

  try {
    const warehouse = await Warehouse.findById(req.params.id);
    if (!warehouse) {
      return sendError(res, 'Warehouse not found.', 404);
    }

    const payload = req.body || {};

    if (payload.name !== undefined) warehouse.name = String(payload.name).trim();
    if (payload.code !== undefined) {
      const nextCode = String(payload.code).trim().toUpperCase();
      const duplicate = await Warehouse.findOne({ code: nextCode, _id: { $ne: warehouse._id } });
      if (duplicate) {
        return sendError(res, 'Another warehouse with this code already exists.', 400);
      }
      warehouse.code = nextCode;
    }
    if (payload.type !== undefined) warehouse.type = normalizeType(payload.type);
    if (payload.status !== undefined) warehouse.status = normalizeStatus(payload.status);
    if (payload.primary !== undefined) warehouse.primary = Boolean(payload.primary);
    if (payload.address !== undefined) warehouse.address = String(payload.address).trim();
    if (payload.addressLine1 !== undefined) warehouse.addressLine1 = String(payload.addressLine1).trim();
    if (payload.addressLine2 !== undefined) warehouse.addressLine2 = String(payload.addressLine2).trim();
    if (payload.city !== undefined) warehouse.city = String(payload.city).trim();
    if (payload.state !== undefined) warehouse.state = String(payload.state).trim();
    if (payload.postalCode !== undefined) warehouse.postalCode = String(payload.postalCode).trim();
    if (payload.country !== undefined) warehouse.country = String(payload.country).trim();
    if (payload.manager !== undefined) warehouse.manager = String(payload.manager).trim();
    if (payload.contact !== undefined) warehouse.contact = String(payload.contact).trim();
    if (payload.email !== undefined) warehouse.email = String(payload.email).trim().toLowerCase();
    if (payload.employees !== undefined) warehouse.employees = Number(payload.employees || 0);
    if (payload.machines !== undefined) warehouse.machines = Number(payload.machines || 0);
    if (payload.warehouses !== undefined) warehouse.warehouses = Number(payload.warehouses || 0);
    if (Array.isArray(payload.departments)) warehouse.departments = payload.departments;
    if (Array.isArray(payload.operations)) warehouse.operations = payload.operations;
    if (payload.company !== undefined) warehouse.company = payload.company;
    if (payload.location !== undefined) warehouse.location = String(payload.location).trim();
    if (payload.createdAtText !== undefined) warehouse.createdAtText = String(payload.createdAtText).trim();
    if (payload.createdAt !== undefined) warehouse.createdAtText = String(payload.createdAt).trim();

    warehouse.lastUpdated = new Date();
    await warehouse.save();

    return sendSuccess(res, 'Warehouse updated successfully.', sanitizeWarehouse(warehouse), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update warehouse.', error.statusCode || 500);
  }
};

const patchWarehouseStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Warehouse status update is unavailable.', 503);
  }

  try {
    const warehouse = await Warehouse.findById(req.params.id);
    if (!warehouse) {
      return sendError(res, 'Warehouse not found.', 404);
    }

    const { status } = req.body || {};
    warehouse.status = normalizeStatus(status);
    warehouse.lastUpdated = new Date();
    await warehouse.save();

    return sendSuccess(res, 'Warehouse status updated successfully.', sanitizeWarehouse(warehouse), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update warehouse status.', error.statusCode || 500);
  }
};

const deleteWarehouse = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Warehouse deletion is unavailable.', 503);
  }

  try {
    const warehouse = await Warehouse.findById(req.params.id);
    if (!warehouse) {
      return sendError(res, 'Warehouse not found.', 404);
    }

    warehouse.status = 'Inactive';
    warehouse.lastUpdated = new Date();
    await warehouse.save();

    return sendSuccess(res, 'Warehouse deactivated successfully. This is a safe soft-delete to preserve references.', sanitizeWarehouse(warehouse), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate warehouse.', error.statusCode || 500);
  }
};

module.exports = {
  getWarehouses,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  patchWarehouseStatus,
  deleteWarehouse,
};
