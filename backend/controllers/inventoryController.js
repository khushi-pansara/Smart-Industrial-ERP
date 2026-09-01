const mongoose = require('mongoose');
const Inventory = require('../models/Inventory');
const InventoryMovement = require('../models/InventoryMovement');
const Product = require('../models/Product');
const Warehouse = require('../models/Warehouse');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStockStatus = (quantity, reorderLevel) => {
  const qty = Number(quantity || 0);
  const reorder = Number(reorderLevel || 0);

  if (qty <= 0) return 'out_of_stock';
  if (qty <= reorder) return 'low_stock';
  return 'in_stock';
};

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'active';

  const lower = raw.toLowerCase();
  if (['active', 'inactive'].includes(lower)) return lower;
  return 'active';
};

const isAdminUser = (user) => {
  const role = String(user?.role || '').trim();
  return role === 'admin' || role === 'Administrator';
};

const sanitizeInventory = (item) => {
  if (!item) return null;

  const doc = item.toObject ? item.toObject() : item;
  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    product: doc.product || null,
    warehouse: doc.warehouse || null,
    quantity: Number(doc.quantity || 0),
    reorderLevel: Number(doc.reorderLevel || 0),
    minimumStock: Number(doc.minimumStock || doc.reorderLevel || 0),
    unit: doc.unit || 'KG',
    batch: doc.batch || '',
    location: doc.location || '',
    status: normalizeStatus(doc.status),
    stockStatus: normalizeStockStatus(doc.quantity, doc.reorderLevel),
    lastUpdated: doc.lastUpdated || doc.updatedAt || null,
  };
};

const sanitizeMovement = (entry) => {
  if (!entry) return null;

  const doc = entry.toObject ? entry.toObject() : entry;
  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    quantityIn: Number(doc.quantityIn || 0),
    quantityOut: Number(doc.quantityOut || 0),
    balanceAfter: Number(doc.balanceAfter || 0),
  };
};

const validateInventoryPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Inventory payload is required.'];
  }

  const product = payload.product;
  const warehouse = payload.warehouse;
  const quantity = Number(payload.quantity ?? 0);
  const reorderLevel = Number(payload.reorderLevel ?? 0);

  if (!product || !mongoose.Types.ObjectId.isValid(String(product))) {
    errors.push('Product is required and must be a valid product reference.');
  }

  if (!warehouse || !mongoose.Types.ObjectId.isValid(String(warehouse))) {
    errors.push('Warehouse is required and must be a valid warehouse reference.');
  }

  if (Number.isNaN(quantity) || quantity < 0) {
    errors.push('Quantity must be a valid non-negative number.');
  }

  if (Number.isNaN(reorderLevel) || reorderLevel < 0) {
    errors.push('Reorder level must be a valid non-negative number.');
  }

  return errors;
};

const getInventoryOverview = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendSuccess(
      res,
      'Inventory overview is unavailable because MongoDB is not connected.',
      {
        summary: { rawMaterial: 0, finishedGoods: 0, lowStock: 0, totalItems: 0 },
        items: [],
        alerts: [],
        recentMovements: [],
      },
      200
    );
  }

  try {
    const inventory = await Inventory.find({}).populate('product warehouse').sort({ createdAt: -1 }).lean();
    const movements = await InventoryMovement.find({}).sort({ createdAt: -1 }).limit(6).lean();

    const items = inventory.map((item) => ({
      id: String(item._id),
      code: item.product?.sku || 'N/A',
      name: item.product?.name || 'Inventory Item',
      category: 'Raw Material',
      stock: Number(item.quantity || 0),
      unit: item.unit || 'KG',
      minimum: Number(item.reorderLevel || item.minimumStock || 0),
      location: item.location || item.warehouse?.code || item.warehouse?.name || 'Main Store',
      status: Number(item.quantity || 0) < Number(item.reorderLevel || item.minimumStock || 0) ? 'Low Stock' : 'Healthy',
      movement: 'In',
      productId: item.product,
      warehouseId: item.warehouse,
    }));

    const summary = {
      rawMaterial: items.reduce((sum, item) => sum + item.stock, 0),
      finishedGoods: 0,
      lowStock: items.filter((item) => item.stock < item.minimum).length,
      totalItems: items.length,
    };

    const alerts = items.filter((item) => item.stock < item.minimum).map((item) => ({
      id: item.id,
      code: item.code,
      item: item.name,
      stockType: item.category,
      currentStock: item.stock,
      minimumStock: item.minimum,
      reorderLevel: item.minimum,
      unit: item.unit,
      supplier: 'System Record',
      location: item.location,
      lastReceived: 'N/A',
      avgDailyConsumption: 0,
      alertLevel: item.stock === 0 ? 'Out of Stock' : 'Low Stock',
      actionStatus: 'Pending Review',
    }));

    const recentMovements = movements.map((entry) => ({
      id: String(entry._id),
      time: new Date(entry.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      item: entry.itemName || 'Inventory Item',
      reference: entry.reference || entry._id,
      quantity: entry.quantityIn ? `+${entry.quantityIn} ${entry.unit}` : `-${entry.quantityOut} ${entry.unit}`,
      type: entry.transactionType === 'stock_issue' ? 'Production Issue' : entry.transactionType === 'production_receipt' ? 'Production Receipt' : 'Stock In',
    }));

    return sendSuccess(res, 'Inventory overview fetched successfully.', { summary, items, alerts, recentMovements }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch inventory overview.', 500);
  }
};

const getInventory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendSuccess(res, 'Inventory is unavailable because MongoDB is not connected.', [], 200);
  }

  try {
    const inventory = await Inventory.find({}).populate('product warehouse').sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Inventory fetched successfully.', inventory.map(sanitizeInventory), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch inventory.', 500);
  }
};

const getInventoryById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'Inventory details are unavailable because MongoDB is not connected.', 503);
  }

  try {
    const item = await Inventory.findById(req.params.id).populate('product warehouse');
    if (!item) {
      return sendError(res, 'Inventory record not found.', 404);
    }

    return sendSuccess(res, 'Inventory record fetched successfully.', sanitizeInventory(item), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch inventory record.', 500);
  }
};

const createInventory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Inventory creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateInventoryPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    const product = await Product.findById(payload.product);
    const warehouse = await Warehouse.findById(payload.warehouse);

    if (!product) {
      return sendError(res, 'Product not found.', 404);
    }

    if (!warehouse) {
      return sendError(res, 'Warehouse not found.', 404);
    }

    const quantity = Number(payload.quantity ?? 0);
    const reorderLevel = Number(payload.reorderLevel ?? 0);
    const minimumStock = Number(payload.minimumStock ?? reorderLevel ?? 0);
    const item = await Inventory.findOne({ product: product._id, warehouse: warehouse._id });

    if (item) {
      item.quantity = quantity;
      item.reorderLevel = reorderLevel;
      item.minimumStock = minimumStock;
      item.unit = payload.unit || item.unit || 'KG';
      item.batch = payload.batch || item.batch || '';
      item.location = payload.location || item.location || '';
      item.stockStatus = normalizeStockStatus(quantity, reorderLevel);
      item.lastUpdated = new Date();
      item.updatedBy = req.user?._id || item.updatedBy || null;
      await item.save();

      return sendSuccess(res, 'Inventory record updated successfully.', sanitizeInventory(item), 200);
    }

    const newItem = await Inventory.create({
      product: product._id,
      warehouse: warehouse._id,
      quantity,
      reorderLevel,
      minimumStock,
      unit: payload.unit || 'KG',
      batch: payload.batch || '',
      location: payload.location || '',
      status: normalizeStatus(payload.status),
      stockStatus: normalizeStockStatus(quantity, reorderLevel),
      lastUpdated: new Date(),
      createdBy: req.user?._id || null,
      updatedBy: req.user?._id || null,
    });

    return sendSuccess(res, 'Inventory record created successfully.', sanitizeInventory(newItem), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create inventory record.', error.statusCode || 500);
  }
};

const updateInventory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Inventory update is unavailable.', 503);
  }

  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) {
      return sendError(res, 'Inventory record not found.', 404);
    }

    const payload = req.body || {};
    const validationErrors = validateInventoryPayload({
      ...item.toObject(),
      ...payload,
    });

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.product !== undefined) item.product = payload.product;
    if (payload.warehouse !== undefined) item.warehouse = payload.warehouse;
    if (payload.quantity !== undefined) item.quantity = Number(payload.quantity || 0);
    if (payload.reorderLevel !== undefined) item.reorderLevel = Number(payload.reorderLevel || 0);
    if (payload.minimumStock !== undefined) item.minimumStock = Number(payload.minimumStock || 0);
    if (payload.unit !== undefined) item.unit = String(payload.unit || 'KG').trim();
    if (payload.batch !== undefined) item.batch = String(payload.batch || '').trim();
    if (payload.location !== undefined) item.location = String(payload.location || '').trim();
    if (payload.status !== undefined) item.status = normalizeStatus(payload.status);

    item.lastUpdated = new Date();
    item.stockStatus = normalizeStockStatus(item.quantity, item.reorderLevel);
    item.updatedBy = req.user?._id || item.updatedBy || null;

    await item.save();

    return sendSuccess(res, 'Inventory record updated successfully.', sanitizeInventory(item), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update inventory record.', error.statusCode || 500);
  }
};

const adjustInventory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Inventory adjustment is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const productId = payload.product || payload.productId;
    const warehouseId = payload.warehouse || payload.warehouseId;
    const quantityDelta = Number(payload.quantityDelta || 0);
    const transactionType = String(payload.transactionType || 'stock_entry').trim();

    if (!productId || !mongoose.Types.ObjectId.isValid(String(productId))) {
      return sendError(res, 'Product reference is required.', 400);
    }

    if (!warehouseId || !mongoose.Types.ObjectId.isValid(String(warehouseId))) {
      return sendError(res, 'Warehouse reference is required.', 400);
    }

    const item = await Inventory.findOne({ product: productId, warehouse: warehouseId });
    if (!item) {
      return sendError(res, 'Inventory record not found for the selected product and warehouse.', 404);
    }

    const nextQuantity = Math.max(0, Number(item.quantity || 0) + quantityDelta);
    item.quantity = nextQuantity;
    item.reorderLevel = Number(payload.reorderLevel ?? item.reorderLevel ?? 0);
    item.minimumStock = Number(payload.minimumStock ?? item.minimumStock ?? item.reorderLevel ?? 0);
    item.stockStatus = normalizeStockStatus(nextQuantity, item.reorderLevel);
    item.lastUpdated = new Date();
    item.updatedBy = req.user?._id || item.updatedBy || null;
    await item.save();

    const movement = await InventoryMovement.create({
      product: productId,
      itemName: payload.itemName || payload.name || 'Inventory Item',
      stockType: payload.stockType || 'raw_material',
      batch: payload.batch || '',
      transactionType,
      quantityIn: quantityDelta > 0 ? Math.abs(quantityDelta) : 0,
      quantityOut: quantityDelta < 0 ? Math.abs(quantityDelta) : 0,
      balanceAfter: nextQuantity,
      unit: payload.unit || item.unit || 'KG',
      sourceDestination: payload.sourceDestination || '',
      reference: payload.reference || '',
      handledBy: payload.handledBy || req.user?.fullName || 'System',
      location: payload.location || item.location || '',
      fromLocation: payload.fromLocation || '',
      toLocation: payload.toLocation || '',
      remarks: payload.remarks || '',
      status: payload.status || 'posted',
      createdBy: req.user?._id || null,
    });

    return sendSuccess(res, 'Inventory adjusted successfully.', { inventory: sanitizeInventory(item), movement: sanitizeMovement(movement) }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to adjust inventory.', error.statusCode || 500);
  }
};

const getInventoryMovements = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendSuccess(res, 'Inventory movement history is unavailable because MongoDB is not connected.', [], 200);
  }

  try {
    const movements = await InventoryMovement.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Inventory movements fetched successfully.', movements.map(sanitizeMovement), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch inventory movements.', 500);
  }
};

const patchInventoryStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Inventory status update is unavailable.', 503);
  }

  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) {
      return sendError(res, 'Inventory record not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can change inventory status.', 403);
    }

    item.status = normalizeStatus(req.body?.status);
    item.stockStatus = normalizeStockStatus(item.quantity, item.reorderLevel);
    item.lastUpdated = new Date();
    await item.save();

    return sendSuccess(res, 'Inventory status updated successfully.', sanitizeInventory(item), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update inventory status.', error.statusCode || 500);
  }
};

const deleteInventory = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Inventory deletion is unavailable.', 503);
  }

  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) {
      return sendError(res, 'Inventory record not found.', 404);
    }

    if (!isAdminUser(req.user)) {
      return sendError(res, 'Only administrators can delete inventory records.', 403);
    }

    await Inventory.findByIdAndDelete(item._id);
    return sendSuccess(res, 'Inventory record deleted successfully.', { id: item._id }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to delete inventory record.', error.statusCode || 500);
  }
};

module.exports = {
  getInventoryOverview,
  getInventory,
  getInventoryById,
  createInventory,
  updateInventory,
  adjustInventory,
  getInventoryMovements,
  patchInventoryStatus,
  deleteInventory,
};
