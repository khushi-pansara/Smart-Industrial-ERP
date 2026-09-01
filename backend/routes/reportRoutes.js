const express = require('express');
const {
  getReports,
  getReportById,
  getReportSummary,
  getReportTypes,
  createReport,
  updateReport,
  patchReportStatus,
  deleteReport,
} = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, getReportSummary);
router.get('/types', protect, getReportTypes);
router.get('/', protect, getReports);
router.get('/:id', protect, getReportById);
router.post('/generate', protect, createReport);
router.post('/', protect, createReport);
router.put('/:id', protect, updateReport);
router.patch('/:id/status', protect, patchReportStatus);
router.delete('/:id', protect, deleteReport);

module.exports = router;
