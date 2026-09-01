const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      default: '',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      default: '',
    },
    module: {
      type: String,
      trim: true,
      default: 'System',
    },
    priority: {
      type: String,
      enum: ['Critical', 'High', 'Medium', 'Low'],
      default: 'Medium',
    },
    type: {
      type: String,
      enum: ['alert', 'warning', 'info', 'success'],
      default: 'info',
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      default: null,
    },
    relatedEntityType: {
      type: String,
      trim: true,
      default: '',
    },
    relatedEntityId: {
      type: String,
      trim: true,
      default: '',
    },
    actionPath: {
      type: String,
      trim: true,
      default: '',
    },
    read: {
      type: Boolean,
      default: false,
    },
    archived: {
      type: Boolean,
      default: false,
    },
    readAt: {
      type: Date,
      default: null,
    },
    dateGroup: {
      type: String,
      enum: ['Today', 'Yesterday', 'Earlier'],
      default: 'Today',
    },
    timeLabel: {
      type: String,
      trim: true,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, read: 1, archived: 1 });
notificationSchema.index({ company: 1 });
notificationSchema.index({ module: 1 });
notificationSchema.index({ priority: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
