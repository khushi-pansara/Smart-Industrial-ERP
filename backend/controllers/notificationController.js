const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const User = require('../models/User');
const Company = require('../models/Company');
const { sendSuccess, sendError } = require('../utils/response');

const normalizePriority = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'Medium';

  const map = {
    critical: 'Critical',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  };

  return map[raw.toLowerCase()] || 'Medium';
};

const normalizeType = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'info';

  const map = {
    alert: 'alert',
    warning: 'warning',
    info: 'info',
    success: 'success',
  };

  return map[raw.toLowerCase()] || 'info';
};

const normalizeDateGroup = (value) => {
  const raw = String(value || '').trim();
  const map = {
    today: 'Today',
    yesterday: 'Yesterday',
    earlier: 'Earlier',
  };

  return map[raw.toLowerCase()] || 'Today';
};

const sanitizeNotification = (record) => {
  if (!record) return null;

  const doc = record.toObject ? record.toObject() : record;

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    title: doc.title || '',
    message: doc.message || '',
    module: doc.module || 'System',
    priority: normalizePriority(doc.priority),
    type: normalizeType(doc.type),
    recipient: doc.recipient || null,
    company: doc.company || null,
    relatedEntityType: doc.relatedEntityType || '',
    relatedEntityId: doc.relatedEntityId || '',
    actionPath: doc.actionPath || '',
    read: Boolean(doc.read),
    archived: Boolean(doc.archived),
    readAt: doc.readAt || null,
    dateGroup: normalizeDateGroup(doc.dateGroup),
    timeLabel: doc.timeLabel || '',
    isActive: doc.isActive !== false,
    createdAt: doc.createdAt || null,
    updatedAt: doc.updatedAt || null,
  };
};

const validateNotificationPayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Notification payload is required.'];
  }

  const title = String(payload.title || '').trim();
  const message = String(payload.message || '').trim();
  const module = String(payload.module || '').trim();
  const priority = normalizePriority(payload.priority);
  const type = normalizeType(payload.type);

  if (!title) {
    errors.push('Notification title is required.');
  }

  if (!message) {
    errors.push('Notification message is required.');
  }

  if (!module) {
    errors.push('Notification module is required.');
  }

  if (!['Critical', 'High', 'Medium', 'Low'].includes(priority)) {
    errors.push('Notification priority is invalid.');
  }

  if (!['alert', 'warning', 'info', 'success'].includes(type)) {
    errors.push('Notification type is invalid.');
  }

  if (payload.recipient && !mongoose.Types.ObjectId.isValid(String(payload.recipient))) {
    errors.push('Recipient must be a valid ObjectId.');
  }

  if (payload.company && !mongoose.Types.ObjectId.isValid(String(payload.company))) {
    errors.push('Company must be a valid ObjectId.');
  }

  return errors;
};

const getNotifications = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Notification data is unavailable.', 503);
  }

  try {
    const notifications = await Notification.find({ isActive: { $ne: false } })
      .populate('recipient company')
      .sort({ createdAt: -1 })
      .lean();

    return sendSuccess(res, 'Notifications fetched successfully.', notifications.map(sanitizeNotification), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch notifications.', 500);
  }
};

const getNotificationById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Notification details are unavailable.', 503);
  }

  try {
    const notification = await Notification.findById(req.params.id).populate('recipient company');
    if (!notification) {
      return sendError(res, 'Notification not found.', 404);
    }

    return sendSuccess(res, 'Notification fetched successfully.', sanitizeNotification(notification), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch notification.', 500);
  }
};

const createNotification = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Notification creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const validationErrors = validateNotificationPayload(payload);

    if (validationErrors.length) {
      return sendError(res, validationErrors[0], 400);
    }

    if (payload.recipient) {
      const user = await User.findById(payload.recipient);
      if (!user) {
        return sendError(res, 'Recipient user not found.', 404);
      }
    }

    if (payload.company) {
      const company = await Company.findById(payload.company);
      if (!company) {
        return sendError(res, 'Company not found.', 404);
      }
    }

    const notification = await Notification.create({
      title: String(payload.title || '').trim(),
      message: String(payload.message || '').trim(),
      module: String(payload.module || 'System').trim(),
      priority: normalizePriority(payload.priority),
      type: normalizeType(payload.type),
      recipient: payload.recipient || null,
      company: payload.company || null,
      relatedEntityType: String(payload.relatedEntityType || '').trim(),
      relatedEntityId: String(payload.relatedEntityId || '').trim(),
      actionPath: String(payload.actionPath || '').trim(),
      read: Boolean(payload.read),
      archived: Boolean(payload.archived),
      readAt: payload.readAt || null,
      dateGroup: normalizeDateGroup(payload.dateGroup),
      timeLabel: String(payload.timeLabel || '').trim(),
      isActive: payload.isActive !== false,
    });

    return sendSuccess(res, 'Notification created successfully.', sanitizeNotification(notification), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create notification.', error.statusCode || 500);
  }
};

const markNotificationAsRead = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Notification read status update is unavailable.', 503);
  }

  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return sendError(res, 'Notification not found.', 404);
    }

    notification.read = true;
    notification.readAt = new Date();
    await notification.save();

    return sendSuccess(res, 'Notification marked as read.', sanitizeNotification(notification), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to mark notification as read.', error.statusCode || 500);
  }
};

const markAllNotificationsAsRead = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Batch notification update is unavailable.', 503);
  }

  try {
    const result = await Notification.updateMany(
      { read: false, isActive: { $ne: false }, archived: false },
      { read: true, readAt: new Date() }
    );

    return sendSuccess(res, 'All visible notifications marked as read.', { modifiedCount: result.modifiedCount }, 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to mark notifications as read.', error.statusCode || 500);
  }
};

const toggleArchiveNotification = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Notification archive update is unavailable.', 503);
  }

  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return sendError(res, 'Notification not found.', 404);
    }

    notification.archived = !notification.archived;
    await notification.save();

    return sendSuccess(res, 'Notification archive state updated.', sanitizeNotification(notification), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update notification archive state.', error.statusCode || 500);
  }
};

const deleteNotification = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Notification deletion is unavailable.', 503);
  }

  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return sendError(res, 'Notification not found.', 404);
    }

    notification.isActive = false;
    notification.archived = true;
    await notification.save();

    return sendSuccess(res, 'Notification deactivated successfully. This preserves notification history while removing it from active lists.', sanitizeNotification(notification), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate notification.', error.statusCode || 500);
  }
};

module.exports = {
  getNotifications,
  getNotificationById,
  createNotification,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  toggleArchiveNotification,
  deleteNotification,
};
