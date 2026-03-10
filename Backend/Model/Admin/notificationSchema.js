const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['Booking', 'Maintenance', 'Security', 'System', 'General'],
        required: true
    },
    message: {
        type: String,
        required: true
    },
    recipientRole: {
        type: String,
        enum: ['Admin', 'Staff', 'All', 'Manager', 'Receptionist', 'Housekeeping'],
        default: 'All'
    },
    isRead: {
        type: Boolean,
        default: false
    },
    relatedId: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: 'onModel'
    },
    onModel: {
        type: String,
        enum: ['Reservation', 'Task', 'User', 'Invoice']
    }
}, {
    timestamps: true
});

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;
