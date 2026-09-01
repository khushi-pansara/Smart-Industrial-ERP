const jwt = require('jsonwebtoken');

const generateToken = (userId, rememberMe = false) => {
  const expiresIn = rememberMe ? '30d' : process.env.JWT_EXPIRES_IN || '1d';

  return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'smart-industrial-erp-secret', {
    expiresIn,
  });
};

module.exports = generateToken;
