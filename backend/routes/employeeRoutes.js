const express = require('express');
const {
  getEmployees,
  getEmployeeById,
  getEmployeeSummary,
  createEmployee,
  updateEmployee,
  patchEmployeeStatus,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, getEmployeeSummary);
router.get('/', protect, getEmployees);
router.get('/:id', protect, getEmployeeById);
router.post('/', protect, createEmployee);
router.put('/:id', protect, updateEmployee);
router.patch('/:id/status', protect, patchEmployeeStatus);
router.delete('/:id', protect, deleteEmployee);

module.exports = router;
