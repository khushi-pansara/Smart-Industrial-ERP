const mongoose = require('mongoose');
const Department = require('../models/Department');
const Company = require('../models/Company');
const Employee = require('../models/Employee');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'active';

  const lower = raw.toLowerCase();
  if (['active', 'inactive'].includes(lower)) return lower;
  return 'active';
};

const sanitizeDepartment = (record) => {
  if (!record) return null;

  const doc = record.toObject ? record.toObject() : record;

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    name: doc.name || '',
    code: doc.code || '',
    description: doc.description || '',
    company: doc.company || null,
    manager: doc.manager || '',
    status: normalizeStatus(doc.status),
    isActive: doc.isActive !== false,
    lastUpdated: doc.lastUpdated || doc.updatedAt || null,
  };
};

const validateDepartmentPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Department payload is required.'];
  }

  const name = String(payload.name || '').trim();
  const code = String(payload.code || '').trim();
  const company = payload.company;

  if (!name) {
    errors.push('Department name is required.');
  }

  if (!code) {
    errors.push('Department code is required.');
  }

  if (company && !mongoose.Types.ObjectId.isValid(String(company))) {
    errors.push('Company reference must be a valid ObjectId.');
  }

  const status = normalizeStatus(payload.status);
  if (!['active', 'inactive'].includes(status)) {
    errors.push('Status must be active or inactive.');
  }

  return errors;
};

const getDepartments = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Department data is unavailable.', 503);
  }

  try {
    const departments = await Department.find({ isActive: { $ne: false } })
      .populate('company')
      .sort({ createdAt: -1 })
      .lean();

    return sendSuccess(res, 'Departments fetched successfully.', departments.map(sanitizeDepartment), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch departments.', 500);
  }
};

const getDepartmentById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Department details are unavailable.', 503);
  }

  try {
    const department = await Department.findById(req.params.id).populate('company');
    if (!department) {
      return sendError(res, 'Department not found.', 404);
    }

    return sendSuccess(res, 'Department fetched successfully.', sanitizeDepartment(department), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch department.', 500);
  }
};

const createDepartment = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Department creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateDepartmentPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.company) {
      const company = await Company.findById(payload.company);
      if (!company) {
        return sendError(res, 'Company not found.', 404);
      }
    }

    const code = String(payload.code || '').trim().toUpperCase();
    const duplicate = await Department.findOne({ code });
    if (duplicate) {
      return sendError(res, 'A department with this code already exists.', 400);
    }

    const department = await Department.create({
      name: String(payload.name || '').trim(),
      code,
      description: String(payload.description || '').trim(),
      company: payload.company || null,
      manager: String(payload.manager || '').trim(),
      status: normalizeStatus(payload.status),
      isActive: payload.isActive !== false,
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Department created successfully.', sanitizeDepartment(department), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create department.', error.statusCode || 500);
  }
};

const updateDepartment = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Department update is unavailable.', 503);
  }

  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return sendError(res, 'Department not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateDepartmentPayload({
      ...department.toObject(),
      ...payload,
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.company) {
      const company = await Company.findById(payload.company);
      if (!company) {
        return sendError(res, 'Company not found.', 404);
      }
      department.company = payload.company;
    }

    if (payload.name !== undefined) department.name = String(payload.name).trim();
    if (payload.code) {
      const nextCode = String(payload.code).trim().toUpperCase();
      const duplicate = await Department.findOne({ code: nextCode, _id: { $ne: department._id } });
      if (duplicate) {
        return sendError(res, 'Another department with this code already exists.', 400);
      }
      department.code = nextCode;
    }
    if (payload.description !== undefined) department.description = String(payload.description).trim();
    if (payload.manager !== undefined) department.manager = String(payload.manager).trim();
    if (payload.status !== undefined) department.status = normalizeStatus(payload.status);
    if (payload.isActive !== undefined) department.isActive = Boolean(payload.isActive !== false);

    department.status = normalizeStatus(department.status);
    department.lastUpdated = new Date();
    await department.save();

    return sendSuccess(res, 'Department updated successfully.', sanitizeDepartment(department), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update department.', error.statusCode || 500);
  }
};

const patchDepartmentStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Department status update is unavailable.', 503);
  }

  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return sendError(res, 'Department not found.', 404);
    }

    const nextStatus = normalizeStatus(req.body?.status);
    department.status = nextStatus;
    department.isActive = nextStatus === 'active';
    department.lastUpdated = new Date();
    await department.save();

    return sendSuccess(res, 'Department status updated successfully.', sanitizeDepartment(department), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update department status.', error.statusCode || 500);
  }
};

const deleteDepartment = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Department deletion is unavailable.', 503);
  }

  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return sendError(res, 'Department not found.', 404);
    }

    const employeesUsingDepartment = await Employee.countDocuments({ department: department._id });
    if (employeesUsingDepartment > 0) {
      department.isActive = false;
      department.status = 'inactive';
      department.lastUpdated = new Date();
      await department.save();

      return sendSuccess(res, 'Department is in use and has been safely deactivated instead of being deleted.', sanitizeDepartment(department), 200);
    }

    await Department.findByIdAndDelete(department._id);
    return sendSuccess(res, 'Department deleted successfully.', { id: department._id }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to delete department.', error.statusCode || 500);
  }
};

module.exports = {
  getDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  patchDepartmentStatus,
  deleteDepartment,
};
