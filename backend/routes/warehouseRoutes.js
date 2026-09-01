const express = require('express');
const {
  getWarehouses,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  patchWarehouseStatus,
  deleteWarehouse,
} = require('../controllers/warehouseController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getWarehouses);
router.get('/:id', protect, getWarehouseById);
router.post('/', protect, createWarehouse);
router.put('/:id', protect, updateWarehouse);
router.patch('/:id/status', protect, patchWarehouseStatus);
router.delete('/:id', protect, deleteWarehouse);

module.exports = router;
