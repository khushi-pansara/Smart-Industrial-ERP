const express = require('express');
const { login, register, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { validateLoginInput, validateRegisterInput } = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/login', validateLoginInput, login);
router.post('/register', validateRegisterInput, register);
router.get('/me', protect, getMe);

module.exports = router;
