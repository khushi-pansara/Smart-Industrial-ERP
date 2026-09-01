const authService = require('../services/authService');
const { sendSuccess, sendError } = require('../utils/response');

const login = async (req, res, next) => {
  try {
    const { identifier, password, rememberMe } = req.body;

    const result = await authService.loginUser({ identifier, password, rememberMe });

    return sendSuccess(res, 'Login successful.', result, 200);
  } catch (error) {
    return sendError(res, error.message || 'Login failed.', error.statusCode || 500);
  }
};

const register = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);
    return sendSuccess(res, 'Registration request submitted successfully.', user, 201);
  } catch (error) {
    return sendError(res, error.message || 'Registration failed.', error.statusCode || 500);
  }
};

const getMe = async (req, res) => {
  return sendSuccess(res, 'User profile fetched successfully.', req.user, 200);
};

module.exports = { login, register, getMe };
