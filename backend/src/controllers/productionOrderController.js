const ProductionOrder = require("../models/ProductionOrder");
const Order = require("../models/Order");
const generateSequenceNo = require("../utils/generateSequenceNo");

/**
 * GET /api/production-orders/stats
 * Returns counts by status.
 */
const getProductionStats = async (req, res, next) => {
  try {
    const statusCounts = await ProductionOrder.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const stats = {
      total: 0,
      Scheduled: 0,
      "In Production": 0,
      "Quality Check": 0,
      Completed: 0,
      Delayed: 0,
    };

    statusCounts.forEach((s) => {
      stats[s._id] = s.count;
      stats.total += s.count;
    });

    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/production-orders
 * List all production orders with optional search.
 */
const getProductionOrders = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.search) {
      const regex = { $regex: req.query.search, $options: "i" };
      filter.$or = [
        { productionOrderNo: regex },
        { salesOrderNo: regex },
        { customer: regex },
        { product: regex },
      ];
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const productionOrders = await ProductionOrder.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: productionOrders.length,
      data: productionOrders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/production-orders/:id
 * Get a single production order.
 */
const getProductionOrder = async (req, res, next) => {
  try {
    const prod = await ProductionOrder.findById(req.params.id).populate(
      "order",
      "orderNo"
    );

    if (!prod) {
      return res.status(404).json({
        success: false,
        message: "Production order not found.",
      });
    }

    res.status(200).json({ success: true, data: prod });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/production-orders
 * Create a production order linked to a sales order.
 */
const createProductionOrder = async (req, res, next) => {
  try {
    const {
      orderId,
      product,
      hsn,
      specification,
      quantity,
      machine,
      shift,
      priority,
      plannedCompletion,
    } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Linked sales order ID is required.",
      });
    }

    if (!product) {
      return res.status(400).json({
        success: false,
        message: "Product is required.",
      });
    }

    // Get the sales order for snapshot data
    const salesOrder = await Order.findById(orderId).lean();
    if (!salesOrder) {
      return res.status(404).json({
        success: false,
        message: "Sales order not found.",
      });
    }

    const productionOrderNo = await generateSequenceNo("PROD", "production");

    const prodOrder = await ProductionOrder.create({
      productionOrderNo,
      order: orderId,
      salesOrderNo: salesOrder.orderNo,
      customer: salesOrder.customerSnapshot?.customerName || "",
      product,
      hsn: hsn || "",
      specification: specification || "",
      quantity,
      machine: machine || "",
      shift: shift || "",
      priority: priority || salesOrder.priority || "Normal",
      plannedCompletion,
      createdBy: req.user._id,
    });

    // Update the linked sales order status
    await Order.findByIdAndUpdate(orderId, { status: "In Production" });

    res.status(201).json({
      success: true,
      message: `Production order ${productionOrderNo} created.`,
      data: prodOrder,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/production-orders/:id
 * Update status, progress, machine, shift.
 */
const updateProductionOrder = async (req, res, next) => {
  try {
    const prod = await ProductionOrder.findById(req.params.id);

    if (!prod) {
      return res.status(404).json({
        success: false,
        message: "Production order not found.",
      });
    }

    const allowedFields = ["status", "progress", "machine", "shift", "plannedCompletion"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        prod[field] = req.body[field];
      }
    });

    // If completed, update sales order to Ready
    if (req.body.status === "Completed") {
      await Order.findByIdAndUpdate(prod.order, { status: "Ready" });
    }

    await prod.save();

    res.status(200).json({
      success: true,
      message: "Production order updated.",
      data: prod,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProductionStats,
  getProductionOrders,
  getProductionOrder,
  createProductionOrder,
  updateProductionOrder,
};
