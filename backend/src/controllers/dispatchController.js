const Dispatch = require("../models/Dispatch");
const Order = require("../models/Order");
const generateSequenceNo = require("../utils/generateSequenceNo");

/**
 * GET /api/dispatches/stats
 * Returns counts by status + POD stats.
 */
const getDispatchStats = async (req, res, next) => {
  try {
    const [statusCounts, podCounts] = await Promise.all([
      Dispatch.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Dispatch.aggregate([{ $group: { _id: "$podStatus", count: { $sum: 1 } } }]),
    ]);

    const stats = {
      total: 0,
      Ready: 0,
      Loading: 0,
      Dispatched: 0,
      "In Transit": 0,
      Delivered: 0,
      Delayed: 0,
    };

    statusCounts.forEach((s) => {
      stats[s._id] = s.count;
      stats.total += s.count;
    });

    const podStats = { Pending: 0, Received: 0, Issue: 0 };
    podCounts.forEach((s) => {
      podStats[s._id] = s.count;
    });

    res.status(200).json({
      success: true,
      data: { statusStats: stats, podStats },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/dispatches
 * List dispatches with optional search and status filter.
 */
const getDispatches = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.search) {
      const regex = { $regex: req.query.search, $options: "i" };
      filter.$or = [
        { orderNo: regex },
        { customer: regex },
        { transporter: regex },
        { vehicleNo: regex },
        { trackingNo: regex },
      ];
    }

    // Filter by today's dispatches
    if (req.query.date === "today") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      filter.dispatchDate = { $gte: today, $lt: tomorrow };
    }

    const dispatches = await Dispatch.find(filter)
      .sort({ dispatchDate: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: dispatches.length,
      data: dispatches,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/dispatches
 * Create a new dispatch record for a ready order.
 */
const createDispatch = async (req, res, next) => {
  try {
    const {
      orderId,
      orderNo,
      customer,
      product,
      quantity,
      transporter,
      vehicleNo,
      trackingNo,
      dispatchDate,
      expectedDelivery,
      priority,
      remarks,
    } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required.",
      });
    }

    if (!transporter?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Transporter name is required.",
      });
    }

    if (!dispatchDate) {
      return res.status(400).json({
        success: false,
        message: "Dispatch date is required.",
      });
    }

    // Verify the order exists
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const dispatchNo = await generateSequenceNo("DSP", "dispatch");

    const dispatch = await Dispatch.create({
      dispatchNo,
      order: orderId,
      orderNo: orderNo || order.orderNo,
      customer: customer || order.customerSnapshot?.customerName || "",
      product: product || "",
      quantity: quantity || "",
      transporter: transporter.trim(),
      vehicleNo: vehicleNo?.trim() || "",
      trackingNo: trackingNo?.trim() || "",
      dispatchDate,
      expectedDelivery: expectedDelivery || null,
      priority: priority || order.priority || "Normal",
      remarks: remarks?.trim() || "",
      createdBy: req.user._id,
    });

    // Update order status to Dispatched
    await Order.findByIdAndUpdate(orderId, { status: "Dispatched" });

    res.status(201).json({
      success: true,
      message: `Dispatch ${dispatchNo} created successfully.`,
      data: dispatch,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/dispatches/:id
 * Update dispatch status or POD status.
 */
const updateDispatch = async (req, res, next) => {
  try {
    const dispatch = await Dispatch.findById(req.params.id);

    if (!dispatch) {
      return res.status(404).json({
        success: false,
        message: "Dispatch not found.",
      });
    }

    const allowedFields = [
      "status",
      "podStatus",
      "vehicleNo",
      "trackingNo",
      "expectedDelivery",
      "remarks",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        dispatch[field] = req.body[field];
      }
    });

    // If delivered, update the order status too
    if (req.body.status === "Delivered") {
      await Order.findByIdAndUpdate(dispatch.order, { status: "Delivered" });
    }

    await dispatch.save();

    res.status(200).json({
      success: true,
      message: "Dispatch updated.",
      data: dispatch,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/dispatches/ready-orders
 * Returns orders with status "Ready" that can be dispatched.
 */
const getReadyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ status: "Ready" })
      .select("orderNo customerSnapshot items priority")
      .sort({ deliveryDate: 1 })
      .lean();

    const formatted = orders.map((o) => ({
      id: o._id,
      orderNo: o.orderNo,
      customer: o.customerSnapshot?.customerName || "",
      product: o.items[0]?.productName || "",
      quantity: `${o.items[0]?.quantity} ${o.items[0]?.unit}` || "",
      priority: o.priority,
    }));

    res.status(200).json({
      success: true,
      count: formatted.length,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDispatchStats,
  getDispatches,
  createDispatch,
  updateDispatch,
  getReadyOrders,
};
