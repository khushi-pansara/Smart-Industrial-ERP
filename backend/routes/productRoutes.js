const express = require('express');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProductStatus,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getProducts);
router.get('/:id', protect, getProductById);
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.patch('/:id/status', protect, patchProductStatus);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
