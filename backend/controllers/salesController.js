const mongoose = require('mongoose');
const Sales = require('../models/Sales');
const Customer = require('../models/Customer');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value, type = 'status') => {
  const raw = String(value || '').trim();
  if (!raw) {
    if (type === 'payment') return 'Pending';
    if (type === 'delivery') return 'Pending';
    if (type === 'return') return 'No Return';
    return 'Draft';
  }

  const lower = raw.toLowerCase();

  if (type === 'payment') {
    const map = {
      paid: 'Paid',
      partiallypaid: 'Partially Paid',
      partially_paid: 'Partially Paid',
      pending: 'Pending',
      unpaid: 'Unpaid',
      overdue: 'Overdue',
    };
    return map[lower] || 'Pending';
  }

  if (type === 'delivery') {
    const map = {
      confirmed: 'Confirmed',
      production: 'Production',
      inproduction: 'Production',
      ready: 'Ready',
      dispatched: 'Dispatched',
      delivered: 'Delivered',
      pending: 'Pending',
    };
    return map[lower] || 'Pending';
  }

  if (type === 'return') {
    const map = {
      noreturn: 'No Return',
      underprocess: 'Under Process',
      closed: 'Closed',
      partiallyapproved: 'Partially Approved',
      partial: 'Partially Approved',
    };
    return map[lower] || 'No Return';
  }

  const map = {
    draft: 'Draft',
    sent: 'Sent',
    negotiation: 'Negotiation',
    approved: 'Approved',
    converted: 'Converted',
    expired: 'Expired',
    issued: 'Issued',
    paid: 'Paid',
    partial: 'Partial',
    pending: 'Pending',
    open: 'Open',
    closed: 'Closed',
    confirmed: 'Confirmed',
    production: 'Production',
    ready: 'Ready',
    dispatched: 'Dispatched',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    underprocess: 'Under Process',
  };
  return map[lower] || 'Draft';
};

const sanitizeSales = (record) => {
  if (!record) return null;

  const doc = record.toObject ? record.toObject() : record;
  const totalAmount = Number(doc.totalAmount || 0);
  const amountReceived = Number(doc.amountReceived || 0);
  const outstandingAmount = Number(doc.outstandingAmount || (totalAmount - amountReceived));

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    salesNumber: doc.salesNumber || '',
    recordType: doc.recordType || 'Sales Order',
    salesOrderNumber: doc.salesOrderNumber || '',
    quotationNumber: doc.quotationNumber || '',
    invoiceNumber: doc.invoiceNumber || '',
    customer: doc.customer || null,
    customerName: doc.customerName || '',
    contactPerson: doc.contactPerson || '',
    phone: doc.phone || '',
    email: doc.email || '',
    gstin: doc.gstin || '',
    product: doc.product || '',
    productName: doc.productName || '',
    quantity: Number(doc.quantity || 0),
    unit: doc.unit || 'KG',
    rate: Number(doc.rate || 0),
    subtotal: Number(doc.subtotal || 0),
    taxPercent: Number(doc.taxPercent || 18),
    taxAmount: Number(doc.taxAmount || 0),
    totalAmount,
    amountReceived,
    outstandingAmount,
    paymentStatus: normalizeStatus(doc.paymentStatus, 'payment'),
    deliveryStatus: normalizeStatus(doc.deliveryStatus, 'delivery'),
    returnStatus: normalizeStatus(doc.returnStatus, 'return'),
    settlementType: doc.settlementType || 'Replacement',
    settlementStatus: doc.settlementStatus || 'Pending',
    inspectionStatus: doc.inspectionStatus || 'Pending',
    stockAdjustment: doc.stockAdjustment || 'Pending',
    salesperson: doc.salesperson || '',
    dueDate: doc.dueDate || null,
    orderDate: doc.orderDate || null,
    invoiceDate: doc.invoiceDate || null,
    validUntil: doc.validUntil || null,
    returnDate: doc.returnDate || null,
    paymentMode: doc.paymentMode || '',
    paymentReference: doc.paymentReference || '',
    status: normalizeStatus(doc.status),
    remarks: doc.remarks || '',
    company: doc.company || null,
    createdBy: doc.createdBy || null,
    isActive: doc.isActive !== false,
    lastUpdated: doc.lastUpdated || doc.updatedAt || null,
  };
};

const validateSalesPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Sales payload is required.'];
  }

  const salesNumber = String(payload.salesNumber || '').trim();
  const customerName = String(payload.customerName || payload.customer || '').trim();
  const totalAmount = Number(payload.totalAmount || 0);
  const quantity = Number(payload.quantity || 0);

  if (!salesNumber) {
    errors.push('Sales number is required.');
  }

  if (!customerName) {
    errors.push('Customer name is required.');
  }

  if (Number.isNaN(totalAmount) || totalAmount < 0) {
    errors.push('Total amount must be a valid non-negative number.');
  }

  if (Number.isNaN(quantity) || quantity < 0) {
    errors.push('Quantity must be a valid non-negative number.');
  }

  if (payload.customer && !mongoose.Types.ObjectId.isValid(String(payload.customer))) {
    errors.push('Customer reference must be a valid ObjectId.');
  }

  return errors;
};

const getSales = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Sales data is unavailable.', 503);
  }

  try {
    const sales = await Sales.find({ isActive: { $ne: false } })
      .populate('customer company createdBy')
      .sort({ createdAt: -1 })
      .lean();

    return sendSuccess(res, 'Sales records fetched successfully.', sales.map(sanitizeSales), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch sales records.', 500);
  }
};

const getSalesById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Sales details are unavailable.', 503);
  }

  try {
    const sale = await Sales.findById(req.params.id).populate('customer company createdBy');
    if (!sale) {
      return sendError(res, 'Sales record not found.', 404);
    }

    return sendSuccess(res, 'Sales record fetched successfully.', sanitizeSales(sale), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch sales record.', 500);
  }
};

const getSalesSummary = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Sales summary is unavailable.', 503);
  }

  try {
    const sales = await Sales.find({ isActive: { $ne: false } }).lean();

    const summary = {
      totalSales: sales.length,
      totalRevenue: sales.reduce((sum, item) => sum + Number(item.totalAmount || 0), 0),
      paid: sales.filter((item) => normalizeStatus(item.paymentStatus, 'payment') === 'Paid').length,
      pending: sales.filter((item) => normalizeStatus(item.paymentStatus, 'payment') === 'Pending').length,
      overdue: sales.filter((item) => normalizeStatus(item.paymentStatus, 'payment') === 'Overdue').length,
      openOrders: sales.filter((item) => normalizeStatus(item.status) !== 'Closed' && normalizeStatus(item.status) !== 'Delivered').length,
      activeCustomers: new Set(sales.filter((item) => item.customerName).map((item) => item.customerName)).size,
    };

    return sendSuccess(res, 'Sales summary fetched successfully.', summary, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch sales summary.', 500);
  }
};

const createSales = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Sales creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateSalesPayload(payload);
    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.customer) {
      const customer = await Customer.findById(payload.customer);
      if (!customer) {
        return sendError(res, 'Customer not found.', 404);
      }
    }

    const salesNumber = String(payload.salesNumber || '').trim();
    const duplicate = await Sales.findOne({ salesNumber: salesNumber.toUpperCase() });
    if (duplicate) {
      return sendError(res, 'A sales record with this number already exists.', 400);
    }

    const quantity = Number(payload.quantity || 0);
    const rate = Number(payload.rate || 0);
    const subtotal = quantity * rate;
    const taxPercent = Number(payload.taxPercent || 18);
    const taxAmount = subtotal * (taxPercent / 100);
    const totalAmount = subtotal + taxAmount;

    const sale = await Sales.create({
      salesNumber: salesNumber || `SO-${Date.now().toString().slice(-6)}`,
      recordType: String(payload.recordType || 'Sales Order').trim(),
      salesOrderNumber: String(payload.salesOrderNumber || '').trim(),
      quotationNumber: String(payload.quotationNumber || '').trim(),
      invoiceNumber: String(payload.invoiceNumber || '').trim(),
      customer: payload.customer || null,
      customerName: String(payload.customerName || '').trim(),
      contactPerson: String(payload.contactPerson || '').trim(),
      phone: String(payload.phone || '').trim(),
      email: String(payload.email || '').trim().toLowerCase(),
      gstin: String(payload.gstin || '').trim(),
      product: String(payload.product || '').trim(),
      productName: String(payload.productName || payload.product || '').trim(),
      quantity,
      unit: String(payload.unit || 'KG').trim(),
      rate,
      subtotal,
      taxPercent,
      taxAmount,
      totalAmount,
      amountReceived: Number(payload.amountReceived || 0),
      outstandingAmount: Number(payload.outstandingAmount || (totalAmount - Number(payload.amountReceived || 0))),
      paymentStatus: normalizeStatus(payload.paymentStatus, 'payment'),
      deliveryStatus: normalizeStatus(payload.deliveryStatus, 'delivery'),
      returnStatus: normalizeStatus(payload.returnStatus, 'return'),
      settlementType: String(payload.settlementType || 'Replacement').trim(),
      settlementStatus: String(payload.settlementStatus || 'Pending').trim(),
      inspectionStatus: String(payload.inspectionStatus || 'Pending').trim(),
      stockAdjustment: String(payload.stockAdjustment || 'Pending').trim(),
      salesperson: String(payload.salesperson || '').trim(),
      dueDate: payload.dueDate || null,
      orderDate: payload.orderDate || null,
      invoiceDate: payload.invoiceDate || null,
      validUntil: payload.validUntil || null,
      returnDate: payload.returnDate || null,
      paymentMode: String(payload.paymentMode || '').trim(),
      paymentReference: String(payload.paymentReference || '').trim(),
      status: normalizeStatus(payload.status),
      remarks: String(payload.remarks || '').trim(),
      company: payload.company || null,
      createdBy: payload.createdBy || req.user?._id || null,
      lastUpdated: new Date(),
      isActive: payload.isActive !== false,
    });

    return sendSuccess(res, 'Sales record created successfully.', sanitizeSales(sale), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create sales record.', error.statusCode || 500);
  }
};

const updateSales = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Sales update is unavailable.', 503);
  }

  try {
    const sale = await Sales.findById(req.params.id);
    if (!sale) {
      return sendError(res, 'Sales record not found.', 404);
    }

    const payload = req.body || {};

    if (payload.customer) {
      const customer = await Customer.findById(payload.customer);
      if (!customer) {
        return sendError(res, 'Customer not found.', 404);
      }
      sale.customer = payload.customer;
    }

    if (payload.salesNumber) {
      const nextNumber = String(payload.salesNumber).trim().toUpperCase();
      const duplicate = await Sales.findOne({ salesNumber: nextNumber, _id: { $ne: sale._id } });
      if (duplicate) {
        return sendError(res, 'Another sales record with this number already exists.', 400);
      }
      sale.salesNumber = nextNumber;
    }

    if (payload.recordType !== undefined) sale.recordType = String(payload.recordType).trim();
    if (payload.salesOrderNumber !== undefined) sale.salesOrderNumber = String(payload.salesOrderNumber).trim();
    if (payload.quotationNumber !== undefined) sale.quotationNumber = String(payload.quotationNumber).trim();
    if (payload.invoiceNumber !== undefined) sale.invoiceNumber = String(payload.invoiceNumber).trim();
    if (payload.customerName !== undefined) sale.customerName = String(payload.customerName).trim();
    if (payload.contactPerson !== undefined) sale.contactPerson = String(payload.contactPerson).trim();
    if (payload.phone !== undefined) sale.phone = String(payload.phone).trim();
    if (payload.email !== undefined) sale.email = String(payload.email).trim().toLowerCase();
    if (payload.gstin !== undefined) sale.gstin = String(payload.gstin).trim();
    if (payload.product !== undefined) sale.product = String(payload.product).trim();
    if (payload.productName !== undefined) sale.productName = String(payload.productName).trim();
    if (payload.quantity !== undefined) sale.quantity = Number(payload.quantity || 0);
    if (payload.unit !== undefined) sale.unit = String(payload.unit).trim();
    if (payload.rate !== undefined) sale.rate = Number(payload.rate || 0);
    if (payload.taxPercent !== undefined) sale.taxPercent = Number(payload.taxPercent || 0);
    if (payload.amountReceived !== undefined) sale.amountReceived = Number(payload.amountReceived || 0);
    if (payload.dueDate !== undefined) sale.dueDate = payload.dueDate || null;
    if (payload.orderDate !== undefined) sale.orderDate = payload.orderDate || null;
    if (payload.invoiceDate !== undefined) sale.invoiceDate = payload.invoiceDate || null;
    if (payload.validUntil !== undefined) sale.validUntil = payload.validUntil || null;
    if (payload.returnDate !== undefined) sale.returnDate = payload.returnDate || null;
    if (payload.paymentMode !== undefined) sale.paymentMode = String(payload.paymentMode).trim();
    if (payload.paymentReference !== undefined) sale.paymentReference = String(payload.paymentReference).trim();
    if (payload.paymentStatus !== undefined) sale.paymentStatus = normalizeStatus(payload.paymentStatus, 'payment');
    if (payload.deliveryStatus !== undefined) sale.deliveryStatus = normalizeStatus(payload.deliveryStatus, 'delivery');
    if (payload.returnStatus !== undefined) sale.returnStatus = normalizeStatus(payload.returnStatus, 'return');
    if (payload.settlementType !== undefined) sale.settlementType = String(payload.settlementType).trim();
    if (payload.settlementStatus !== undefined) sale.settlementStatus = String(payload.settlementStatus).trim();
    if (payload.inspectionStatus !== undefined) sale.inspectionStatus = String(payload.inspectionStatus).trim();
    if (payload.stockAdjustment !== undefined) sale.stockAdjustment = String(payload.stockAdjustment).trim();
    if (payload.salesperson !== undefined) sale.salesperson = String(payload.salesperson).trim();
    if (payload.status !== undefined) sale.status = normalizeStatus(payload.status);
    if (payload.remarks !== undefined) sale.remarks = String(payload.remarks).trim();
    if (payload.company !== undefined) sale.company = payload.company || null;
    if (payload.createdBy !== undefined) sale.createdBy = payload.createdBy || null;
    if (payload.isActive !== undefined) sale.isActive = Boolean(payload.isActive !== false);

    const subtotal = Number(sale.quantity || 0) * Number(sale.rate || 0);
    const taxAmount = subtotal * (Number(sale.taxPercent || 0) / 100);
    sale.subtotal = subtotal;
    sale.taxAmount = taxAmount;
    sale.totalAmount = subtotal + taxAmount;
    sale.outstandingAmount = Math.max(sale.totalAmount - sale.amountReceived, 0);
    sale.lastUpdated = new Date();

    await sale.save();

    return sendSuccess(res, 'Sales record updated successfully.', sanitizeSales(sale), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update sales record.', error.statusCode || 500);
  }
};

const patchSalesStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Sales status update is unavailable.', 503);
  }

  try {
    const sale = await Sales.findById(req.params.id);
    if (!sale) {
      return sendError(res, 'Sales record not found.', 404);
    }

    const { paymentStatus, deliveryStatus, returnStatus, status } = req.body || {};
    if (paymentStatus) sale.paymentStatus = normalizeStatus(paymentStatus, 'payment');
    if (deliveryStatus) sale.deliveryStatus = normalizeStatus(deliveryStatus, 'delivery');
    if (returnStatus) sale.returnStatus = normalizeStatus(returnStatus, 'return');
    if (status) sale.status = normalizeStatus(status);
    sale.lastUpdated = new Date();
    await sale.save();

    return sendSuccess(res, 'Sales status updated successfully.', sanitizeSales(sale), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update sales status.', error.statusCode || 500);
  }
};

const deleteSales = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Sales deletion is unavailable.', 503);
  }

  try {
    const sale = await Sales.findById(req.params.id);
    if (!sale) {
      return sendError(res, 'Sales record not found.', 404);
    }

    sale.isActive = false;
    sale.status = 'Cancelled';
    sale.lastUpdated = new Date();
    await sale.save();

    return sendSuccess(res, 'Sales record deactivated successfully. This is a safe soft-delete to preserve existing customer, order, and inventory references.', sanitizeSales(sale), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate sales record.', error.statusCode || 500);
  }
};

module.exports = {
  getSales,
  getSalesById,
  getSalesSummary,
  createSales,
  updateSales,
  patchSalesStatus,
  deleteSales,
};
