const mongoose = require('mongoose');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Draft';

  const lower = raw.toLowerCase();
  if (lower === 'draft') return 'Draft';
  if (lower === 'confirmed' || lower === 'approved') return 'Confirmed';
  if (lower === 'pending') return 'Pending';
  if (lower === 'in production' || lower === 'in_production' || lower === 'production') return 'In Production';
  if (lower === 'ready' || lower === 'ready for dispatch' || lower === 'ready_for_dispatch') return 'Ready';
  if (lower === 'delayed' || lower === 'delayed / exception' || lower === 'delayed_exception') return 'Delayed';
  if (lower === 'cancelled' || lower === 'canceled') return 'Cancelled';
  return 'Draft';
};

const isAdminUser = (user) => {
  const role = String(user?.role || '').trim();
  return role === 'admin' || role === 'Administrator';
};

const buildOrderNumber = async () => {
  const today = new Date();
  const year = today.getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  const count = await Order.countDocuments();
  return `ORD-${year}-${String(count + random).slice(-4)}`;
};

const sanitizeItem = (item) => {
  if (!item) return null;

  const doc = item.toObject ? item.toObject() : item;
  const quantity = Number(doc.quantity || 0);
  const rate = Number(doc.rate || 0);
  const amount = Number(doc.amount || quantity * rate);

  return {
    ...doc,
    _id: doc._id,
    product: doc.product || null,
    productId: doc.productId || '',
    productName: doc.productName || '',
    hsn: doc.hsn || '',
    material: doc.material || '',
    dimensionType: doc.dimensionType || '1 Dimension',
    dimensionUnit: doc.dimensionUnit || 'mm',
    dimensionValues: Array.isArray(doc.dimensionValues) ? doc.dimensionValues : [''],
    quantity,
    unit: doc.unit || 'KG',
    rate,
    amount,
  };
};

const sanitizeOrder = async (order) => {
  if (!order) return null;

  const doc = order.toObject ? order.toObject() : order;
  const items = await OrderItem.find({ order: doc._id }).lean();

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    orderNumber: doc.orderNumber || `ORD-${String(doc._id).slice(-4)}`,
    status: normalizeStatus(doc.status),
    priority: doc.priority || 'Normal',
    paymentTerms: doc.paymentTerms || '30 Days',
    orderDate: doc.orderDate ? new Date(doc.orderDate).toISOString() : null,
    deliveryDate: doc.deliveryDate ? new Date(doc.deliveryDate).toISOString() : null,
    subtotal: Number(doc.subtotal || 0),
    gstAmount: Number(doc.gstAmount || 0),
    grandTotal: Number(doc.grandTotal || 0),
    items: items.map(sanitizeItem),
  };
};

const validateOrderPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Order payload is required.'];
  }

  const customerName = String(payload.customerName || payload.customer?.customerName || '').trim();
  const deliveryDate = payload.deliveryDate;
  const items = Array.isArray(payload.items) ? payload.items : [];

  if (!customerName) {
    errors.push('Customer name is required.');
  }

  if (!deliveryDate) {
    errors.push('Delivery date is required.');
  }

  if (!items.length) {
    errors.push('At least one order item is required.');
  }

  items.forEach((item, index) => {
    if (!item || typeof item !== 'object') {
      errors.push(`Order item ${index + 1} is invalid.`);
      return;
    }

    if (!String(item.hsn || '').trim()) {
      errors.push(`Order item ${index + 1} is missing HSN.`);
    }

    if (!String(item.material || '').trim()) {
      errors.push(`Order item ${index + 1} is missing product material.`);
    }

    if (!String(item.product || item.productName || '').trim()) {
      errors.push(`Order item ${index + 1} is missing product name.`);
    }

    if (Number(item.quantity || 0) <= 0) {
      errors.push(`Order item ${index + 1} must have a quantity greater than zero.`);
    }

    if (Number(item.rate || 0) < 0) {
      errors.push(`Order item ${index + 1} rate cannot be negative.`);
    }
  });

  return errors;
};

const getOrders = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Order data is unavailable.', 503);
  }

  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
    const sanitized = await Promise.all(orders.map((order) => sanitizeOrder(order)));
    return sendSuccess(res, 'Orders fetched successfully.', sanitized, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch orders.', 500);
  }
};

const getOrderById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Order details are unavailable.', 503);
  }

  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return sendError(res, 'Order not found.', 404);
    }

    return sendSuccess(res, 'Order fetched successfully.', await sanitizeOrder(order), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch order.', 500);
  }
};

const createOrder = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Order creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateOrderPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const orderNumber = String(payload.orderNumber || await buildOrderNumber()).trim().toUpperCase();
    const duplicateOrder = await Order.findOne({ orderNumber });
    if (duplicateOrder) {
      return sendError(res, 'An order with this number already exists.', 400);
    }

    const status = normalizeStatus(payload.status || 'Confirmed');
    const order = await Order.create({
      orderNumber,
      customer: payload.customer || payload.customerId || null,
      customerName: String(payload.customerName || payload.customer?.customerName || '').trim(),
      customerCode: String(payload.customerCode || payload.customer?.customerCode || '').trim(),
      contactPerson: String(payload.contactPerson || payload.customer?.contactPerson || '').trim(),
      phone: String(payload.phone || payload.customer?.phone || '').trim(),
      email: String(payload.email || payload.customer?.email || '').trim().toLowerCase(),
      billingAddress: String(payload.billingAddress || payload.customer?.billingAddress || '').trim(),
      shippingAddress: String(payload.shippingAddress || payload.customer?.shippingAddress || '').trim(),
      poNumber: String(payload.poNumber || payload.orderInfo?.poNumber || '').trim(),
      orderDate: payload.orderDate ? new Date(payload.orderDate) : new Date(),
      deliveryDate: payload.deliveryDate ? new Date(payload.deliveryDate) : null,
      priority: String(payload.priority || payload.orderInfo?.priority || 'Normal').trim(),
      paymentTerms: String(payload.paymentTerms || payload.orderInfo?.paymentTerms || '30 Days').trim(),
      salesPerson: String(payload.salesPerson || payload.orderInfo?.salesPerson || '').trim(),
      notes: String(payload.notes || payload.orderInfo?.notes || '').trim(),
      gstPercent: Number(payload.gstPercent || 18),
      subtotal: Number(payload.subtotal || 0),
      gstAmount: Number(payload.gstAmount || 0),
      grandTotal: Number(payload.grandTotal || Number(payload.subtotal || 0) + Number(payload.gstAmount || 0)),
      status,
      company: payload.company || null,
      createdBy: payload.createdBy || null,
      lastUpdated: new Date(),
    });

    const items = Array.isArray(payload.items) ? payload.items : [];
    const orderItems = await Promise.all(items.map(async (item) => {
      const lineItem = await OrderItem.create({
        order: order._id,
        product: item.product || null,
        productId: String(item.productId || '').trim(),
        productName: String(item.product || item.productName || '').trim(),
        hsn: String(item.hsn || '').trim(),
        material: String(item.material || '').trim(),
        dimensionType: item.dimensionType || '1 Dimension',
        dimensionUnit: item.dimensionUnit || 'mm',
        dimensionValues: Array.isArray(item.dimensionValues) ? item.dimensionValues.map(String) : [''],
        quantity: Number(item.quantity || 0),
        unit: item.unit || 'KG',
        rate: Number(item.rate || 0),
        amount: Number(item.amount || Number(item.quantity || 0) * Number(item.rate || 0)),
        status: 'Active',
      });
      return sanitizeItem(lineItem);
    }));

    const populatedOrder = await sanitizeOrder(order);
    populatedOrder.items = orderItems;

    return sendSuccess(res, 'Order created successfully.', populatedOrder, 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create order.', error.statusCode || 500);
  }
};

const updateOrder = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Order update is unavailable.', 503);
  }

  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return sendError(res, 'Order not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateOrderPayload({
      ...order.toObject(),
      ...payload,
      customerName: payload.customerName || order.customerName,
      deliveryDate: payload.deliveryDate || order.deliveryDate,
      items: Array.isArray(payload.items) ? payload.items : orderItemsToPayload(await OrderItem.find({ order: order._id }).lean()),
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.orderNumber) {
      const nextOrderNumber = String(payload.orderNumber).trim().toUpperCase();
      const duplicate = await Order.findOne({ orderNumber: nextOrderNumber, _id: { $ne: order._id } });
      if (duplicate) {
        return sendError(res, 'Another order with this number already exists.', 400);
      }
      order.orderNumber = nextOrderNumber;
    }

    if (payload.customer !== undefined) order.customer = payload.customer || null;
    if (payload.customerName !== undefined) order.customerName = String(payload.customerName).trim();
    if (payload.customerCode !== undefined) order.customerCode = String(payload.customerCode).trim();
    if (payload.contactPerson !== undefined) order.contactPerson = String(payload.contactPerson).trim();
    if (payload.phone !== undefined) order.phone = String(payload.phone).trim();
    if (payload.email !== undefined) order.email = String(payload.email).trim().toLowerCase();
    if (payload.billingAddress !== undefined) order.billingAddress = String(payload.billingAddress).trim();
    if (payload.shippingAddress !== undefined) order.shippingAddress = String(payload.shippingAddress).trim();
    if (payload.poNumber !== undefined) order.poNumber = String(payload.poNumber).trim();
    if (payload.orderDate !== undefined) order.orderDate = payload.orderDate ? new Date(payload.orderDate) : null;
    if (payload.deliveryDate !== undefined) order.deliveryDate = payload.deliveryDate ? new Date(payload.deliveryDate) : null;
    if (payload.priority !== undefined) order.priority = String(payload.priority).trim();
    if (payload.paymentTerms !== undefined) order.paymentTerms = String(payload.paymentTerms).trim();
    if (payload.salesPerson !== undefined) order.salesPerson = String(payload.salesPerson).trim();
    if (payload.notes !== undefined) order.notes = String(payload.notes).trim();
    if (payload.gstPercent !== undefined) order.gstPercent = Number(payload.gstPercent || 0);
    if (payload.subtotal !== undefined) order.subtotal = Number(payload.subtotal || 0);
    if (payload.gstAmount !== undefined) order.gstAmount = Number(payload.gstAmount || 0);
    if (payload.grandTotal !== undefined) order.grandTotal = Number(payload.grandTotal || 0);
    if (payload.status !== undefined) order.status = normalizeStatus(payload.status);
    if (payload.company !== undefined) order.company = payload.company || null;
    if (payload.createdBy !== undefined) order.createdBy = payload.createdBy || null;
    order.lastUpdated = new Date();

    await order.save();

    if (Array.isArray(payload.items)) {
      await OrderItem.deleteMany({ order: order._id });
      await Promise.all(payload.items.map(async (item) => {
        await OrderItem.create({
          order: order._id,
          product: item.product || null,
          productId: String(item.productId || '').trim(),
          productName: String(item.product || item.productName || '').trim(),
          hsn: String(item.hsn || '').trim(),
          material: String(item.material || '').trim(),
          dimensionType: item.dimensionType || '1 Dimension',
          dimensionUnit: item.dimensionUnit || 'mm',
          dimensionValues: Array.isArray(item.dimensionValues) ? item.dimensionValues.map(String) : [''],
          quantity: Number(item.quantity || 0),
          unit: item.unit || 'KG',
          rate: Number(item.rate || 0),
          amount: Number(item.amount || Number(item.quantity || 0) * Number(item.rate || 0)),
          status: 'Active',
        });
      }));
    }

    return sendSuccess(res, 'Order updated successfully.', await sanitizeOrder(order), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update order.', error.statusCode || 500);
  }
};

const orderItemsToPayload = (items) => {
  return items.map((item) => ({
    product: item.product || item.productId || item.productName || '',
    productId: item.productId || '',
    productName: item.productName || item.product || '',
    hsn: item.hsn || '',
    material: item.material || '',
    dimensionType: item.dimensionType || '1 Dimension',
    dimensionUnit: item.dimensionUnit || 'mm',
    dimensionValues: Array.isArray(item.dimensionValues) ? item.dimensionValues : [''],
    quantity: Number(item.quantity || 0),
    unit: item.unit || 'KG',
    rate: Number(item.rate || 0),
    amount: Number(item.amount || 0),
  }));
};

const patchOrderStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Order status update is unavailable.', 503);
  }

  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return sendError(res, 'Order not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can update order status.', 403);
    }

    order.status = normalizeStatus(req.body?.status || order.status);
    order.lastUpdated = new Date();
    await order.save();

    return sendSuccess(res, 'Order status updated successfully.', await sanitizeOrder(order), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update order status.', error.statusCode || 500);
  }
};

const deleteOrder = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Order deletion is unavailable.', 503);
  }

  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return sendError(res, 'Order not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can delete orders.', 403);
    }

    await OrderItem.deleteMany({ order: order._id });
    await Order.findByIdAndDelete(order._id);

    return sendSuccess(res, 'Order deleted successfully.', { id: order._id }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to delete order.', error.statusCode || 500);
  }
};

module.exports = {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  patchOrderStatus,
  deleteOrder,
};
