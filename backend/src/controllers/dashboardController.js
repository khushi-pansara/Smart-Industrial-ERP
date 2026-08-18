const Order = require("../models/Order");
const ProductionOrder = require("../models/ProductionOrder");
const Dispatch = require("../models/Dispatch");

/**
 * GET /api/dashboard/stats
 * Returns all KPI card data for the home dashboard.
 */
const getStats = async (req, res, next) => {
  try {
    // ── Order statistics ──────────────────────────────────────────
    const totalOrders = await Order.countDocuments({
      status: { $ne: "Draft" },
    });

    const pendingOrders = await Order.countDocuments({
      status: { $in: ["Pending", "Confirmed"] },
    });

    // ── Order status distribution ─────────────────────────────────
    const orderStatusCounts = await Order.aggregate([
      { $match: { status: { $ne: "Draft" } } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const statusMap = {};
    orderStatusCounts.forEach((s) => {
      statusMap[s._id] = s.count;
    });

    // ── Production statistics ─────────────────────────────────────
    const productionOrders = await ProductionOrder.countDocuments({});

    const productionStatusCounts = await ProductionOrder.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const prodStatusMap = {};
    productionStatusCounts.forEach((s) => {
      prodStatusMap[s._id] = s.count;
    });

    // ── Financial statistics ──────────────────────────────────────
    // Month-to-date turnover from delivered/dispatched orders
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const turnoverResult = await Order.aggregate([
      {
        $match: {
          status: { $in: ["Delivered", "Dispatched"] },
          createdAt: { $gte: startOfMonth },
        },
      },
      { $group: { _id: null, total: { $sum: "$grandTotal" } } },
    ]);

    const turnoverMTD = turnoverResult[0]?.total || 0;

    // ── Dispatch statistics ───────────────────────────────────────
    const readyForDispatch = await Order.countDocuments({ status: "Ready" });

    const dispatchStats = await Dispatch.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const dispatchMap = {};
    dispatchStats.forEach((s) => {
      dispatchMap[s._id] = s.count;
    });

    res.status(200).json({
      success: true,
      data: {
        kpis: {
          totalOrders,
          pendingOrders,
          turnoverMTD,
          productionOrders,
          readyForDispatch,
        },
        orderStatusDistribution: statusMap,
        productionStatusDistribution: prodStatusMap,
        dispatchStatusDistribution: dispatchMap,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/dashboard/recent-orders
 * Returns the 5 most recently created orders for the home dashboard table.
 */
const getRecentOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ status: { $ne: "Draft" } })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("customer", "customerName");

    const formatted = orders.map((o) => ({
      id: o._id,
      orderNo: o.orderNo,
      customer:
        o.customerSnapshot?.customerName ||
        o.customer?.customerName ||
        "Unknown",
      product: o.items[0]?.productName || "",
      quantity: `${o.items[0]?.quantity} ${o.items[0]?.unit}` || "",
      status: o.status,
      deliveryDate: o.deliveryDate,
    }));

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, getRecentOrders };
