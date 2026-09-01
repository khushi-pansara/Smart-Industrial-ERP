const express = require('express');
const {
  getProductions,
  getProductionById,
  getProductionSummary,
  createProduction,
  updateProduction,
  patchProductionStatus,
  deleteProduction,
} = require('../controllers/productionController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, getProductionSummary);
router.get('/', protect, getProductions);
router.get('/:id', protect, getProductionById);
router.post('/', protect, createProduction);
router.put('/:id', protect, updateProduction);
router.patch('/:id/status', protect, patchProductionStatus);
router.delete('/:id', protect, deleteProduction);

module.exports = router;
