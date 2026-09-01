const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/companies', require('./companyRoutes'));
router.use('/products', require('./productRoutes'));
router.use('/categories', require('./categoryRoutes'));
router.use('/suppliers', require('./supplierRoutes'));
router.use('/customers', require('./customerRoutes'));
router.use('/orders', require('./orderRoutes'));
router.use('/inventory', require('./inventoryRoutes'));
router.use('/warehouses', require('./warehouseRoutes'));
router.use('/production', require('./productionRoutes'));
router.use('/purchase', require('./purchaseRoutes'));
router.use('/sales', require('./salesRoutes'));
router.use('/employees', require('./employeeRoutes'));
router.use('/departments', require('./departmentRoutes'));
router.use('/reports', require('./reportRoutes'));
router.use('/notifications', require('./notificationRoutes'));
router.use('/settings', require('./settingsRoutes'));

module.exports = router;
