const express = require('express');
const {
  getDashboardSummary,
  getDashboardStatistics,
  getDashboardRecentOrders,
  getDashboardStockAlerts,
  getDashboardProduction,
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, getDashboardSummary);
router.get('/statistics', protect, getDashboardStatistics);
router.get('/recent-orders', protect, getDashboardRecentOrders);
router.get('/stock-alerts', protect, getDashboardStockAlerts);
router.get('/production', protect, getDashboardProduction);

module.exports = router;
