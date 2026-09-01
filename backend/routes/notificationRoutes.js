const express = require('express');
const {
  getNotifications,
  getNotificationById,
  createNotification,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  toggleArchiveNotification,
  deleteNotification,
} = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getNotifications);
router.get('/:id', protect, getNotificationById);
router.post('/', protect, createNotification);
router.patch('/:id/read', protect, markNotificationAsRead);
router.patch('/read-all', protect, markAllNotificationsAsRead);
router.patch('/:id/archive', protect, toggleArchiveNotification);
router.delete('/:id', protect, deleteNotification);

module.exports = router;
