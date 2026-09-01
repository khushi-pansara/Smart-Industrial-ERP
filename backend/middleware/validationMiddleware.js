const { sendError } = require('../utils/response');

const validateLoginInput = (req, res, next) => {
  const { identifier, password } = req.body || {};

  if (!identifier || !password) {
    return sendError(res, 'Username/email and password are required.', 400);
  }

  if (typeof identifier !== 'string' || typeof password !== 'string') {
    return sendError(res, 'Invalid login payload.', 400);
  }

  next();
};

const validateRegisterInput = (req, res, next) => {
  const { fullName, email, username, password } = req.body || {};

  if (!fullName || !email || !username || !password) {
    return sendError(res, 'Full name, email, username, and password are required.', 400);
  }

  if (password.length < 6) {
    return sendError(res, 'Password must be at least 6 characters long.', 400);
  }

  next();
};

module.exports = { validateLoginInput, validateRegisterInput };
