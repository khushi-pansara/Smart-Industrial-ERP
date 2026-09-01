const express = require('express');
const {
  getPurchases,
  getPurchaseById,
  getPurchaseSummary,
  createPurchase,
  updatePurchase,
  patchPurchaseStatus,
  deletePurchase,
} = require('../controllers/purchaseController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, getPurchaseSummary);
router.get('/', protect, getPurchases);
router.get('/:id', protect, getPurchaseById);
router.post('/', protect, createPurchase);
router.put('/:id', protect, updatePurchase);
router.patch('/:id/status', protect, patchPurchaseStatus);
router.delete('/:id', protect, deletePurchase);

module.exports = router;
