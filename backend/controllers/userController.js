const mongoose = require('mongoose');
const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/response');

const roleDisplayMap = {
  admin: 'Administrator',
  Administrator: 'Administrator',
  manager: 'Production Manager',
  employee: 'Production Worker',
  viewer: 'Restricted',
  'Production Manager': 'Production Manager',
  'Production Worker': 'Production Worker',
  'Sales Manager': 'Sales Manager',
  'Sales Executive': 'Sales Executive',
  'Inventory Staff': 'Inventory Staff',
  'Purchase Staff': 'Purchase Staff',
  'CRM Executive': 'CRM Executive',
  'Accounts Staff': 'Accounts Staff',
  'Dispatch Staff': 'Dispatch Staff',
};

const statusDisplayMap = {
  active: 'Active',
  inactive: 'Inactive',
  pending: 'Pending',
};

const normalizeRole = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'employee';

  const lower = raw.toLowerCase();
  const map = {
    admin: 'admin',
    administrator: 'Administrator',
    manager: 'manager',
    employee: 'employee',
    viewer: 'viewer',
    'production manager': 'Production Manager',
    'production worker': 'Production Worker',
    'sales manager': 'Sales Manager',
    'sales executive': 'Sales Executive',
    'inventory staff': 'Inventory Staff',
    'purchase staff': 'Purchase Staff',
    'crm executive': 'CRM Executive',
    'accounts staff': 'Accounts Staff',
    'dispatch staff': 'Dispatch Staff',
  };

  return map[lower] || raw;
};

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'pending';

  const lower = raw.toLowerCase();
  if (['active', 'inactive', 'pending'].includes(lower)) {
    return lower;
  }

  return 'pending';
};

const isAdminUser = (user) => {
  const role = normalizeRole(user?.role || '');
  return role === 'admin' || role === 'Administrator';
};

const generateUserCode = (department = 'Production') => {
  const prefixMap = {
    Management: 'MGT',
    Production: 'PRD',
    Sales: 'SAL',
    Inventory: 'INV',
    Purchase: 'PUR',
    CRM: 'CRM',
    Accounts: 'ACC',
    Dispatch: 'DSP',
  };

  const prefix = prefixMap[department] || 'USR';
  const random = String(Math.floor(1000 + Math.random() * 9000));
  return `${prefix}${random}`;
};

const sanitizeUser = (user) => {
  const doc = user?.toObject ? user.toObject() : user;
  if (!doc) return null;

  const roleValue = normalizeRole(doc.role || 'employee');
  const statusValue = normalizeStatus(doc.status || 'pending');

  return {
    _id: doc._id,
    id: doc._id,
    name: doc.fullName || doc.name || 'User',
    fullName: doc.fullName || doc.name || 'User',
    username: doc.username,
    email: doc.email,
    phone: doc.phone || 'Not added',
    department: doc.department || 'Production',
    role: roleDisplayMap[roleValue] || roleValue,
    accessLevel: doc.accessLevel || 'Restricted',
    status: statusDisplayMap[statusValue] || 'Active',
    userCode: doc.userCode || generateUserCode(doc.department || 'Production'),
    lastActive: doc.lastActive || 'Never signed in',
    joined: doc.joined ? new Date(doc.joined).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A',
    company: doc.company || null,
    lastLogin: doc.lastLogin || null,
    rememberMe: !!doc.rememberMe,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
};

const getUsers = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. User management data is unavailable.', 503);
  }

  try {
    const users = await User.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Users fetched successfully.', users.map(sanitizeUser), 200);
  } catch (error) {
    return sendError(res, 'Unable to fetch users.', 500);
  }
};

const createUser = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. User creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const fullName = String(payload.fullName || '').trim();
    const username = String(payload.username || '').trim();
    const email = String(payload.email || '').trim();
    const password = String(payload.password || '').trim();

    if (!fullName || !username || !email || !password) {
      return sendError(res, 'Full name, username, email, and password are required.', 400);
    }

    const existingEmail = await User.findOne({ email: email.toLowerCase() });
    if (existingEmail) {
      return sendError(res, 'A user with this email already exists.', 400);
    }

    const existingUsername = await User.findOne({ username: username.toLowerCase() });
    if (existingUsername) {
      return sendError(res, 'A user with this username already exists.', 400);
    }

    const role = normalizeRole(payload.role || 'employee');
    const status = normalizeStatus(payload.status || 'active');
    const department = String(payload.department || 'Production').trim() || 'Production';
    const phone = String(payload.phone || '').trim();
    const accessLevel = String(payload.accessLevel || 'Restricted').trim() || 'Restricted';
    const userCode = String(payload.userCode || generateUserCode(department)).trim();

    const user = await User.create({
      fullName,
      username: username.toLowerCase(),
      email: email.toLowerCase(),
      password,
      role,
      department,
      phone,
      accessLevel,
      status,
      userCode,
      lastActive: 'Never signed in',
      joined: new Date(),
    });

    return sendSuccess(res, 'User created successfully.', sanitizeUser(user), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create user.', error.statusCode || 500);
  }
};

const updateUser = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. User update is unavailable.', 503);
  }

  try {
    const { id } = req.params;
    const payload = req.body || {};

    const user = await User.findById(id);
    if (!user) {
      return sendError(res, 'User not found.', 404);
    }

    if (payload.fullName) user.fullName = String(payload.fullName).trim();
    if (payload.email) user.email = String(payload.email).trim().toLowerCase();
    if (payload.username) user.username = String(payload.username).trim().toLowerCase();
    if (payload.department) user.department = String(payload.department).trim();
    if (payload.phone !== undefined) user.phone = String(payload.phone).trim();
    if (payload.accessLevel) user.accessLevel = String(payload.accessLevel).trim();
    if (payload.role) user.role = normalizeRole(payload.role);
    if (payload.status) user.status = normalizeStatus(payload.status);
    if (payload.userCode) user.userCode = String(payload.userCode).trim();

    const duplicateEmail = await User.findOne({ email: user.email, _id: { $ne: id } });
    if (duplicateEmail) {
      return sendError(res, 'Another user with this email already exists.', 400);
    }

    const duplicateUsername = await User.findOne({ username: user.username, _id: { $ne: id } });
    if (duplicateUsername) {
      return sendError(res, 'Another user with this username already exists.', 400);
    }

    await user.save();
    return sendSuccess(res, 'User updated successfully.', sanitizeUser(user), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update user.', error.statusCode || 500);
  }
};

const softDeleteUser = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. User deletion is unavailable.', 503);
  }

  try {
    const { id } = req.params;
    const currentUser = req.user;

    if (!isAdminUser(currentUser)) {
      return sendError(res, 'Only administrators can delete users.', 403);
    }

    if (String(currentUser?._id || currentUser?.id) === String(id)) {
      return sendError(res, 'You cannot delete your own administrator account.', 400);
    }

    const user = await User.findById(id);
    if (!user) {
      return sendError(res, 'User not found.', 404);
    }

    user.status = 'inactive';
    user.lastActive = 'Deactivated';
    await user.save();

    return sendSuccess(res, 'User deactivated successfully. This is a safe soft-delete to preserve history.', sanitizeUser(user), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate user.', error.statusCode || 500);
  }
};

const patchUserStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Status update is unavailable.', 503);
  }

  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!status) {
      return sendError(res, 'Status is required.', 400);
    }

    const normalizedStatus = normalizeStatus(status);
    if (!['active', 'inactive', 'pending'].includes(normalizedStatus)) {
      return sendError(res, 'Status must be active, inactive, or pending.', 400);
    }

    const user = await User.findById(id);
    if (!user) {
      return sendError(res, 'User not found.', 404);
    }

    if (isAdminUser(req.user) || String(req.user?._id || req.user?.id) === String(id)) {
      user.status = normalizedStatus;
      user.lastActive = normalizedStatus === 'active' ? 'Active now' : 'Updated';
      await user.save();
      return sendSuccess(res, 'User status updated successfully.', sanitizeUser(user), 200);
    }

    return sendError(res, 'Only administrators can update user status.', 403);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update user status.', error.statusCode || 500);
  }
};

const patchUserRole = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Role update is unavailable.', 503);
  }

  try {
    const { id } = req.params;
    const { role } = req.body || {};

    if (!role) {
      return sendError(res, 'Role is required.', 400);
    }

    const normalizedRole = normalizeRole(role);
    const validRoles = [
      'admin',
      'manager',
      'employee',
      'viewer',
      'Administrator',
      'Production Manager',
      'Production Worker',
      'Sales Manager',
      'Sales Executive',
      'Inventory Staff',
      'Purchase Staff',
      'CRM Executive',
      'Accounts Staff',
      'Dispatch Staff',
    ];

    if (!validRoles.includes(normalizedRole)) {
      return sendError(res, 'Role is not supported for this application.', 400);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can update user roles.', 403);
    }

    const user = await User.findById(id);
    if (!user) {
      return sendError(res, 'User not found.', 404);
    }

    user.role = normalizedRole;
    await user.save();

    return sendSuccess(res, 'User role updated successfully.', sanitizeUser(user), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update user role.', error.statusCode || 500);
  }
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  softDeleteUser,
  patchUserStatus,
  patchUserRole,
};
