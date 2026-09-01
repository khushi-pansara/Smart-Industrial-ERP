const mongoose = require('mongoose');
const Product = require('../models/Product');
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

const sanitizeProduct = (product) => {
  if (!product) return null;

  const doc = product.toObject ? product.toObject() : product;
  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    sku: doc.sku || '',
    name: doc.name || '',
    category: doc.category || null,
    unitPrice: Number(doc.unitPrice || 0),
    stockQuantity: Number(doc.stockQuantity || 0),
    status: normalizeStatus(doc.status),
  };
};

const validateProductPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Product payload is required.'];
  }

  const name = String(payload.name || '').trim();
  const sku = String(payload.sku || '').trim();
  const unitPrice = Number(payload.unitPrice ?? 0);
  const stockQuantity = Number(payload.stockQuantity ?? 0);
  const status = normalizeStatus(payload.status);
  const category = payload.category;

  if (!name) {
    errors.push('Product name is required.');
  }

  if (!sku) {
    errors.push('SKU is required.');
  }

  if (category && !mongoose.Types.ObjectId.isValid(String(category))) {
    errors.push('Category must be a valid category reference.');
  }

  if (Number.isNaN(unitPrice) || unitPrice < 0) {
    errors.push('Unit price must be a valid non-negative number.');
  }

  if (Number.isNaN(stockQuantity) || stockQuantity < 0) {
    errors.push('Stock quantity must be a valid non-negative number.');
  }

  if (!['active', 'inactive'].includes(status)) {
    errors.push('Status must be active or inactive.');
  }

  return errors;
};

const getProducts = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Product data is unavailable.', 503);
  }

  try {
    const products = await Product.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Products fetched successfully.', products.map(sanitizeProduct), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch products.', 500);
  }
};

const getProductById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Product details are unavailable.', 503);
  }

  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return sendError(res, 'Product not found.', 404);
    }

    return sendSuccess(res, 'Product fetched successfully.', sanitizeProduct(product), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch product.', 500);
  }
};

const createProduct = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Product creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateProductPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const sku = String(payload.sku).trim().toUpperCase();
    const existingSku = await Product.findOne({ sku });
    if (existingSku) {
      return sendError(res, 'A product with this SKU already exists.', 400);
    }

    const product = await Product.create({
      name: String(payload.name).trim(),
      sku,
      category: payload.category || null,
      unitPrice: Number(payload.unitPrice || 0),
      stockQuantity: Number(payload.stockQuantity || 0),
      status: normalizeStatus(payload.status),
      description: String(payload.description || '').trim(),
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Product created successfully.', sanitizeProduct(product), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create product.', error.statusCode || 500);
  }
};

const updateProduct = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Product update is unavailable.', 503);
  }

  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return sendError(res, 'Product not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateProductPayload({
      ...product.toObject(),
      ...payload,
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.sku) {
      const nextSku = String(payload.sku).trim().toUpperCase();
      const existingSku = await Product.findOne({ sku: nextSku, _id: { $ne: product._id } });
      if (existingSku) {
        return sendError(res, 'A product with this SKU already exists.', 400);
      }
      product.sku = nextSku;
    }

    if (payload.name !== undefined) product.name = String(payload.name).trim();
    if (payload.category !== undefined) product.category = payload.category || null;
    if (payload.unitPrice !== undefined) product.unitPrice = Number(payload.unitPrice);
    if (payload.stockQuantity !== undefined) product.stockQuantity = Number(payload.stockQuantity);
    if (payload.status !== undefined) product.status = normalizeStatus(payload.status);
    if (payload.description !== undefined) product.description = String(payload.description).trim();
    product.lastUpdated = new Date();

    await product.save();

    return sendSuccess(res, 'Product updated successfully.', sanitizeProduct(product), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update product.', error.statusCode || 500);
  }
};

const patchProductStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Product status update is unavailable.', 503);
  }

  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return sendError(res, 'Product not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can change product status.', 403);
    }

    const nextStatus = normalizeStatus(req.body?.status);
    product.status = nextStatus;
    product.lastUpdated = new Date();
    await product.save();

    return sendSuccess(res, 'Product status updated successfully.', sanitizeProduct(product), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update product status.', error.statusCode || 500);
  }
};

const deleteProduct = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Product deletion is unavailable.', 503);
  }

  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return sendError(res, 'Product not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can deactivate products.', 403);
    }

    product.status = 'inactive';
    product.lastUpdated = new Date();
    await product.save();

    return sendSuccess(res, 'Product deactivated successfully. This is a safe soft-delete to preserve references.', sanitizeProduct(product), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate product.', error.statusCode || 500);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProductStatus,
  deleteProduct,
};
