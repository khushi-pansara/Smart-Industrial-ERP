const express = require('express');
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  patchCategoryStatus,
  deleteCategory,
} = require('../controllers/categoryController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getCategories);
router.get('/:id', protect, getCategoryById);
router.post('/', protect, createCategory);
router.put('/:id', protect, updateCategory);
router.patch('/:id/status', protect, patchCategoryStatus);
router.delete('/:id', protect, deleteCategory);

module.exports = router;
