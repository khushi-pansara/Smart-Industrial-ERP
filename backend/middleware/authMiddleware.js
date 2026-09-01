const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { sendError } = require('../utils/response');

const devAdminUser = {
  _id: 'dev-admin-user',
  fullName: 'System Administrator',
  username: 'admin',
  email: 'admin@company.com',
  role: 'admin',
  company: null,
  status: 'active',
};

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return sendError(res, 'Not authorized, no token provided.', 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'smart-industrial-erp-secret');

    if (mongoose.connection.readyState !== 1) {
      if (decoded.id === devAdminUser._id) {
        req.user = devAdminUser;
        return next();
      }

      return sendError(res, 'User not found for this token.', 401);
    }

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return sendError(res, 'User not found for this token.', 401);
    }

    if (user.status !== 'active') {
      return sendError(res, 'Account is inactive. Please contact your administrator.', 403);
    }

    req.user = user;
    next();
  } catch (error) {
    return sendError(res, 'Invalid or expired token.', 401);
  }
};

module.exports = { protect };
