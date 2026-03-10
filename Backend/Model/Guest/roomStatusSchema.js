const mongoose = require("mongoose");

const roomStatusSchema = new mongoose.Schema({
    roomNumber: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Requested', 'In Progress', 'Completed', 'Cancelled'],
        default: 'Requested'
    },
    serviceType: {
        type: String,
        required: true
    },
    guestName: {
        type: String,
        required: true
    },
    details: {
        type: String
    }
}, {
    timestamps: true
});

const RoomStatus = mongoose.model("RoomStatus", roomStatusSchema);

module.exports = RoomStatus;
