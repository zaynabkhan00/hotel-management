const express = require("express");
const router = express.Router();
const Notification = require("../../Model/Admin/notificationSchema");

// Get notifications (filtered by role if needed, currently fetches all for demo simplicity)
router.get('/', async (req, res) => {
    try {
        const notifications = await Notification.find().sort({ createdAt: -1 }).limit(20);
        const unreadCount = await Notification.countDocuments({ isRead: false });
        res.status(200).json({ success: true, data: notifications, unread: unreadCount });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// Mark as read
router.put('/mark-read/:id', async (req, res) => {
    try {
        await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
        res.status(200).json({ success: true });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// Mark all as read
router.put('/mark-all-read', async (req, res) => {
    try {
        await Notification.updateMany({ isRead: false }, { isRead: true });
        res.status(200).json({ success: true });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// Create notification (Internal/Manual)
router.post('/', async (req, res) => {
    try {
        const notification = await Notification.create(req.body);

        // Real-time emit
        const io = req.app.get('io');
        if (io) {
            io.emit('new-notification', notification);
        }

        res.status(201).json({ success: true, data: notification });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

module.exports = router;
