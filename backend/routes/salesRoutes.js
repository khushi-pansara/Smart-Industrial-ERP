const express = require('express');
const {
  getSales,
  getSalesById,
  getSalesSummary,
  createSales,
  updateSales,
  patchSalesStatus,
  deleteSales,
} = require('../controllers/salesController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, getSalesSummary);
router.get('/', protect, getSales);
router.get('/:id', protect, getSalesById);
router.post('/', protect, createSales);
router.put('/:id', protect, updateSales);
router.patch('/:id/status', protect, patchSalesStatus);
router.delete('/:id', protect, deleteSales);

module.exports = router;
