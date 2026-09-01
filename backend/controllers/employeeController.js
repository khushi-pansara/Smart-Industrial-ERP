const mongoose = require('mongoose');
const Employee = require('../models/Employee');
const Department = require('../models/Department');
const Company = require('../models/Company');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'pending';

  const lower = raw.toLowerCase();
  const map = {
    active: 'active',
    inactive: 'inactive',
    pending: 'pending',
  };

  return map[lower] || 'pending';
};

const sanitizeEmployee = (record) => {
  if (!record) return null;

  const doc = record.toObject ? record.toObject() : record;

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    employeeCode: doc.employeeCode || '',
    fullName: doc.fullName || '',
    email: doc.email || '',
    phone: doc.phone || '',
    department: doc.department || null,
    departmentName: doc.departmentName || '',
    designation: doc.designation || '',
    manager: doc.manager || '',
    company: doc.company || null,
    user: doc.user || null,
    employmentType: doc.employmentType || 'Permanent',
    joiningDate: doc.joiningDate || null,
    status: normalizeStatus(doc.status),
    address: doc.address || '',
    emergencyContact: doc.emergencyContact || '',
    notes: doc.notes || '',
    isActive: doc.isActive !== false,
    lastUpdated: doc.lastUpdated || doc.updatedAt || null,
  };
};

const validateEmployeePayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Employee payload is required.'];
  }

  const fullName = String(payload.fullName || '').trim();
  const email = String(payload.email || '').trim();
  const phone = String(payload.phone || '').trim();

  if (!fullName) {
    errors.push('Employee name is required.');
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Email format is invalid.');
  }

  if (phone && phone.length < 7) {
    errors.push('Phone number is invalid.');
  }

  if (payload.department && !mongoose.Types.ObjectId.isValid(String(payload.department))) {
    errors.push('Department reference must be a valid ObjectId.');
  }

  if (payload.company && !mongoose.Types.ObjectId.isValid(String(payload.company))) {
    errors.push('Company reference must be a valid ObjectId.');
  }

  return errors;
};

const getEmployees = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Employee data is unavailable.', 503);
  }

  try {
    const employees = await Employee.find({ isActive: { $ne: false } })
      .populate('department company user')
      .sort({ createdAt: -1 })
      .lean();

    return sendSuccess(res, 'Employees fetched successfully.', employees.map(sanitizeEmployee), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch employees.', 500);
  }
};

const getEmployeeById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Employee details are unavailable.', 503);
  }

  try {
    const employee = await Employee.findById(req.params.id).populate('department company user');
    if (!employee) {
      return sendError(res, 'Employee not found.', 404);
    }

    return sendSuccess(res, 'Employee fetched successfully.', sanitizeEmployee(employee), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch employee.', 500);
  }
};

const getEmployeeSummary = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Employee summary is unavailable.', 503);
  }

  try {
    const employees = await Employee.find({ isActive: { $ne: false } }).lean();

    const summary = {
      total: employees.length,
      active: employees.filter((employee) => normalizeStatus(employee.status) === 'active').length,
      inactive: employees.filter((employee) => normalizeStatus(employee.status) === 'inactive').length,
      pending: employees.filter((employee) => normalizeStatus(employee.status) === 'pending').length,
    };

    return sendSuccess(res, 'Employee summary fetched successfully.', summary, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch employee summary.', 500);
  }
};

const createEmployee = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Employee creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateEmployeePayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.department) {
      const department = await Department.findById(payload.department);
      if (!department) {
        return sendError(res, 'Department not found.', 404);
      }
    }

    if (payload.company) {
      const company = await Company.findById(payload.company);
      if (!company) {
        return sendError(res, 'Company not found.', 404);
      }
    }

    const employeeCode = String(payload.employeeCode || '').trim();
    if (employeeCode) {
      const duplicate = await Employee.findOne({ employeeCode: employeeCode.toUpperCase() });
      if (duplicate) {
        return sendError(res, 'An employee with this code already exists.', 400);
      }
    }

    const employee = await Employee.create({
      employeeCode: employeeCode || `EMP-${Date.now().toString().slice(-6)}`,
      fullName: String(payload.fullName || '').trim(),
      email: String(payload.email || '').trim().toLowerCase(),
      phone: String(payload.phone || '').trim(),
      department: payload.department || null,
      departmentName: String(payload.departmentName || '').trim(),
      designation: String(payload.designation || '').trim(),
      manager: String(payload.manager || '').trim(),
      company: payload.company || null,
      user: payload.user || null,
      employmentType: String(payload.employmentType || 'Permanent').trim(),
      joiningDate: payload.joiningDate || null,
      status: normalizeStatus(payload.status),
      address: String(payload.address || '').trim(),
      emergencyContact: String(payload.emergencyContact || '').trim(),
      notes: String(payload.notes || '').trim(),
      isActive: payload.isActive !== false,
      lastUpdated: new Date(),
    });

    return sendSuccess(res, 'Employee created successfully.', sanitizeEmployee(employee), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create employee.', error.statusCode || 500);
  }
};

const updateEmployee = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Employee update is unavailable.', 503);
  }

  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return sendError(res, 'Employee not found.', 404);
    }

    const payload = req.body || {};

    if (payload.department) {
      const department = await Department.findById(payload.department);
      if (!department) {
        return sendError(res, 'Department not found.', 404);
      }
      employee.department = payload.department;
    }

    if (payload.company) {
      const company = await Company.findById(payload.company);
      if (!company) {
        return sendError(res, 'Company not found.', 404);
      }
      employee.company = payload.company;
    }

    if (payload.employeeCode) {
      const nextCode = String(payload.employeeCode).trim().toUpperCase();
      const duplicate = await Employee.findOne({ employeeCode: nextCode, _id: { $ne: employee._id } });
      if (duplicate) {
        return sendError(res, 'Another employee with this code already exists.', 400);
      }
      employee.employeeCode = nextCode;
    }

    if (payload.fullName !== undefined) employee.fullName = String(payload.fullName).trim();
    if (payload.email !== undefined) employee.email = String(payload.email).trim().toLowerCase();
    if (payload.phone !== undefined) employee.phone = String(payload.phone).trim();
    if (payload.departmentName !== undefined) employee.departmentName = String(payload.departmentName).trim();
    if (payload.designation !== undefined) employee.designation = String(payload.designation).trim();
    if (payload.manager !== undefined) employee.manager = String(payload.manager).trim();
    if (payload.user !== undefined) employee.user = payload.user || null;
    if (payload.employmentType !== undefined) employee.employmentType = String(payload.employmentType).trim();
    if (payload.joiningDate !== undefined) employee.joiningDate = payload.joiningDate || null;
    if (payload.status !== undefined) employee.status = normalizeStatus(payload.status);
    if (payload.address !== undefined) employee.address = String(payload.address).trim();
    if (payload.emergencyContact !== undefined) employee.emergencyContact = String(payload.emergencyContact).trim();
    if (payload.notes !== undefined) employee.notes = String(payload.notes).trim();
    if (payload.isActive !== undefined) employee.isActive = Boolean(payload.isActive !== false);

    employee.lastUpdated = new Date();
    await employee.save();

    return sendSuccess(res, 'Employee updated successfully.', sanitizeEmployee(employee), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update employee.', error.statusCode || 500);
  }
};

const patchEmployeeStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Employee status update is unavailable.', 503);
  }

  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return sendError(res, 'Employee not found.', 404);
    }

    const { status } = req.body || {};
    if (status) {
      employee.status = normalizeStatus(status);
    }
    employee.lastUpdated = new Date();
    await employee.save();

    return sendSuccess(res, 'Employee status updated successfully.', sanitizeEmployee(employee), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update employee status.', error.statusCode || 500);
  }
};

const deleteEmployee = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Employee deletion is unavailable.', 503);
  }

  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return sendError(res, 'Employee not found.', 404);
    }

    employee.isActive = false;
    employee.status = 'inactive';
    employee.lastUpdated = new Date();
    await employee.save();

    return sendSuccess(res, 'Employee deactivated successfully. This is a safe soft-delete to preserve references.', sanitizeEmployee(employee), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate employee.', error.statusCode || 500);
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  getEmployeeSummary,
  createEmployee,
  updateEmployee,
  patchEmployeeStatus,
  deleteEmployee,
};
