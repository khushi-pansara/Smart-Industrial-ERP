const mongoose = require('mongoose');
const Category = require('../models/Category');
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

const sanitizeCategory = (category) => {
  if (!category) return null;

  const doc = category.toObject ? category.toObject() : category;
  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    code: doc.code || '',
    name: doc.name || '',
    description: doc.description || '',
    parentCategory: doc.parentCategory || null,
    status: normalizeStatus(doc.status),
    sortOrder: Number(doc.sortOrder || 0),
  };
};

const validateCategoryPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Category payload is required.'];
  }

  const name = String(payload.name || '').trim();
  const code = String(payload.code || '').trim();
  const status = normalizeStatus(payload.status);
  const parentCategory = payload.parentCategory;

  if (!name) {
    errors.push('Category name is required.');
  }

  if (!code) {
    errors.push('Category code is required.');
  }

  if (parentCategory && !mongoose.Types.ObjectId.isValid(String(parentCategory))) {
    errors.push('Parent category must be a valid category reference.');
  }

  if (!['active', 'inactive'].includes(status)) {
    errors.push('Status must be active or inactive.');
  }

  return errors;
};

const getCategories = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Category data is unavailable.', 503);
  }

  try {
    const categories = await Category.find({}).sort({ sortOrder: 1, createdAt: 1 }).populate('parentCategory').lean();
    return sendSuccess(res, 'Categories fetched successfully.', categories.map(sanitizeCategory), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch categories.', 500);
  }
};

const getCategoryById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Category details are unavailable.', 503);
  }

  try {
    const category = await Category.findById(req.params.id).populate('parentCategory');
    if (!category) {
      return sendError(res, 'Category not found.', 404);
    }

    return sendSuccess(res, 'Category fetched successfully.', sanitizeCategory(category), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch category.', 500);
  }
};

const createCategory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Category creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateCategoryPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const name = String(payload.name).trim();
    const code = String(payload.code).trim().toUpperCase();
    const parentCategory = payload.parentCategory || null;

    if (parentCategory && String(parentCategory) === String(req.params?.id || '')) {
      return sendError(res, 'A category cannot be its own parent.', 400);
    }

    if (parentCategory) {
      const parent = await Category.findById(parentCategory);
      if (!parent) {
        return sendError(res, 'Parent category not found.', 404);
      }
    }

    const existingCode = await Category.findOne({ code });
    if (existingCode) {
      return sendError(res, 'A category with this code already exists.', 400);
    }

    const category = await Category.create({
      name,
      code,
      description: String(payload.description || '').trim(),
      parentCategory,
      status: normalizeStatus(payload.status),
      sortOrder: Number(payload.sortOrder || 0),
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Category created successfully.', sanitizeCategory(category), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create category.', error.statusCode || 500);
  }
};

const updateCategory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Category update is unavailable.', 503);
  }

  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return sendError(res, 'Category not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateCategoryPayload({
      ...category.toObject(),
      ...payload,
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.name !== undefined) category.name = String(payload.name).trim();
    if (payload.code) {
      const nextCode = String(payload.code).trim().toUpperCase();
      const existingCode = await Category.findOne({ code: nextCode, _id: { $ne: category._id } });
      if (existingCode) {
        return sendError(res, 'Another category with this code already exists.', 400);
      }
      category.code = nextCode;
    }
    if (payload.description !== undefined) category.description = String(payload.description).trim();
    if (payload.parentCategory !== undefined) {
      const parentCategory = payload.parentCategory || null;
      if (parentCategory && String(parentCategory) === String(category._id)) {
        return sendError(res, 'A category cannot be its own parent.', 400);
      }
      if (parentCategory) {
        const parent = await Category.findById(parentCategory);
        if (!parent) {
          return sendError(res, 'Parent category not found.', 404);
        }
      }
      category.parentCategory = parentCategory;
    }
    if (payload.status !== undefined) category.status = normalizeStatus(payload.status);
    if (payload.sortOrder !== undefined) category.sortOrder = Number(payload.sortOrder || 0);
    category.lastUpdated = new Date();

    await category.save();

    return sendSuccess(res, 'Category updated successfully.', sanitizeCategory(category), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update category.', error.statusCode || 500);
  }
};

const patchCategoryStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Category status update is unavailable.', 503);
  }

  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return sendError(res, 'Category not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can change category status.', 403);
    }

    category.status = normalizeStatus(req.body?.status);
    category.lastUpdated = new Date();
    await category.save();

    return sendSuccess(res, 'Category status updated successfully.', sanitizeCategory(category), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update category status.', error.statusCode || 500);
  }
};

const deleteCategory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Category deletion is unavailable.', 503);
  }

  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return sendError(res, 'Category not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can deactivate categories.', 403);
    }

    const productRefs = await Product.countDocuments({ category: category._id });
    if (productRefs > 0) {
      category.status = 'inactive';
      category.lastUpdated = new Date();
      await category.save();
      return sendSuccess(res, 'Category is in use by products. It was deactivated instead of being deleted to preserve Product references.', sanitizeCategory(category), 200);
    }

    await Category.findByIdAndDelete(category._id);
    return sendSuccess(res, 'Category deleted successfully.', { id: category._id }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to delete category.', error.statusCode || 500);
  }
};

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  patchCategoryStatus,
  deleteCategory,
};
