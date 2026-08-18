const Order = require("../models/Order");
const Customer = require("../models/Customer");
const generateSequenceNo = require("../utils/generateSequenceNo");

/**
 * GET /api/orders/stats
 * Returns counts by status for summary cards.
 */
const getOrderStats = async (req, res, next) => {
  try {
    const statusCounts = await Order.aggregate([
      { $match: { status: { $ne: "Draft" } } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const stats = {
      total: 0,
      Pending: 0,
      Confirmed: 0,
      "In Production": 0,
      Ready: 0,
      Dispatched: 0,
      Delivered: 0,
      Delayed: 0,
      Cancelled: 0,
    };

    statusCounts.forEach((s) => {
      stats[s._id] = s.count;
      if (s._id !== "Draft") {
        stats.total += s.count;
      }
    });

    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/orders
 * List orders with pagination, search, and status filter.
 *
 * Query params:
 *   page       - page number (default: 1)
 *   limit      - results per page (default: 10)
 *   search     - text search on orderNo, customerName, product
 *   status     - filter by status (comma-separated allowed)
 *   priority   - filter by priority
 *   sort       - field to sort by (default: -createdAt)
 */
const getOrders = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    // Build filter
    const filter = { status: { $ne: "Draft" } };

    if (req.query.status) {
      const statuses = req.query.status.split(",").map((s) => s.trim());
      filter.status = { $in: statuses };
    }

    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    if (req.query.search) {
      const regex = { $regex: req.query.search, $options: "i" };
      filter.$or = [
        { orderNo: regex },
        { "customerSnapshot.customerName": regex },
        { "items.productName": regex },
        { salesPerson: regex },
      ];
    }

    // Sort
    const sortField = req.query.sort || "-createdAt";
    const sortObj = {};
    if (sortField.startsWith("-")) {
      sortObj[sortField.slice(1)] = -1;
    } else {
      sortObj[sortField] = 1;
    }

    const [orders, total] = await Promise.all([
      Order.find(filter).sort(sortObj).skip(skip).limit(limit).lean(),
      Order.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: orders,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/orders/:id
 * Get a single order by ID.
 */
const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "customer",
      "customerName customerCode"
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/orders
 * Create a new order (Confirmed or Draft).
 *
 * Body:
 *   customer     - { customerName, customerCode, contactPerson, phone, email, billingAddress, shippingAddress }
 *   orderInfo    - { poNumber, orderDate, deliveryDate, priority, paymentTerms, salesPerson, notes }
 *   items        - [{ productId, productName, hsn, specification, quantity, unit, rate }]
 *   gstPercent   - number
 *   status       - "Confirmed" | "Draft"
 */
const createOrder = async (req, res, next) => {
  try {
    const { customer: customerData, orderInfo, items, gstPercent, status } =
      req.body;

    // ── Validate ─────────────────────────────────────────────────
    if (!customerData?.customerName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Customer name is required.",
      });
    }

    if (!orderInfo?.deliveryDate) {
      return res.status(400).json({
        success: false,
        message: "Delivery date is required.",
      });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one order item is required.",
      });
    }

    for (const item of items) {
      if (!item.productName?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Each item must have a product selected.",
        });
      }
      if (!item.quantity || Number(item.quantity) <= 0) {
        return res.status(400).json({
          success: false,
          message: "Each item must have a valid quantity.",
        });
      }
      if (item.rate === undefined || item.rate === null || Number(item.rate) < 0) {
        return res.status(400).json({
          success: false,
          message: "Each item must have a valid rate.",
        });
      }
    }

    // ── Find or create customer ───────────────────────────────────
    let customerId;
    // Try to find an existing customer with same name (case-insensitive)
    let customer = await Customer.findOne({
      customerName: { $regex: `^${customerData.customerName.trim()}$`, $options: "i" },
    });

    if (!customer) {
      customer = await Customer.create({
        ...customerData,
        customerName: customerData.customerName.trim(),
        createdBy: req.user._id,
      });
    }
    customerId = customer._id;

    // ── Generate order number ─────────────────────────────────────
    const orderNo = await generateSequenceNo("ORD", "order");

    // ── Map items ─────────────────────────────────────────────────
    const mappedItems = items.map((item) => ({
      product: item.productId || undefined,
      productName: item.productName.trim(),
      hsn: item.hsn?.trim() || "",
      specification: item.specification?.trim() || "",
      quantity: Number(item.quantity),
      unit: item.unit || "KG",
      rate: Number(item.rate),
    }));

    // ── Create order ──────────────────────────────────────────────
    const orderStatus = status === "Draft" ? "Draft" : "Confirmed";

    const newOrder = await Order.create({
      orderNo,
      customer: customerId,
      customerSnapshot: {
        customerName: customer.customerName,
        customerCode: customer.customerCode,
        contactPerson: customer.contactPerson,
        phone: customer.phone,
        email: customer.email,
        billingAddress: customer.billingAddress,
        shippingAddress: customer.shippingAddress,
      },
      poNumber: orderInfo.poNumber?.trim() || "",
      orderDate: orderInfo.orderDate || new Date(),
      deliveryDate: orderInfo.deliveryDate,
      priority: orderInfo.priority || "Normal",
      paymentTerms: orderInfo.paymentTerms || "30 Days",
      salesPerson: orderInfo.salesPerson?.trim() || "",
      notes: orderInfo.notes?.trim() || "",
      status: orderStatus,
      items: mappedItems,
      gstPercent: Number(gstPercent) || 18,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: `Order ${newOrder.orderNo} created successfully.`,
      data: newOrder,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/orders/:id
 * Update an order's status or other fields.
 */
const updateOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const allowedFields = [
      "status",
      "priority",
      "deliveryDate",
      "paymentTerms",
      "salesPerson",
      "notes",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        order[field] = req.body[field];
      }
    });

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order updated.",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/orders/:id
 * Cancel (soft delete) an order by setting status to Cancelled.
 */
const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    order.status = "Cancelled";
    await order.save();

    res.status(200).json({
      success: true,
      message: `Order ${order.orderNo} has been cancelled.`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOrderStats,
  getOrders,
  getOrder,
  createOrder,
  updateOrder,
  deleteOrder,
};
