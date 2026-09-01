const express = require('express');
const {
  getUsers,
  createUser,
  updateUser,
  softDeleteUser,
  patchUserStatus,
  patchUserRole,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getUsers);
router.post('/', protect, createUser);
router.put('/:id', protect, updateUser);
router.delete('/:id', protect, softDeleteUser);
router.patch('/:id/status', protect, patchUserStatus);
router.patch('/:id/role', protect, patchUserRole);

module.exports = router;
