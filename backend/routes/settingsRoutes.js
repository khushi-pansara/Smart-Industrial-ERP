const express = require('express');
const {
  getSettings,
  getSettingsById,
  createSettings,
  updateSettings,
} = require('../controllers/settingsController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getSettings);
router.get('/:id', protect, getSettingsById);
router.post('/', protect, createSettings);
router.patch('/:id', protect, updateSettings);

module.exports = router;
