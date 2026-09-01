const express = require('express');
const {
  getInventoryOverview,
  getInventory,
  getInventoryById,
  createInventory,
  updateInventory,
  adjustInventory,
  getInventoryMovements,
  patchInventoryStatus,
  deleteInventory,
} = require('../controllers/inventoryController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/overview', protect, getInventoryOverview);
router.get('/movements', protect, getInventoryMovements);
router.get('/', protect, getInventory);
router.get('/:id', protect, getInventoryById);
router.post('/', protect, createInventory);
router.post('/adjust', protect, adjustInventory);
router.put('/:id', protect, updateInventory);
router.patch('/:id/status', protect, patchInventoryStatus);
router.delete('/:id', protect, deleteInventory);

module.exports = router;
