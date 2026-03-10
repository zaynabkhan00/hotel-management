const mongoose = require("mongoose");

const messageSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    subject: {
        type: String,
        required: true,
        enum: ["General Concierge Inquiry", "Bespoke Event Hosting", "Corporate Partnership", "Press & Media Relations"],
        default: "General Concierge Inquiry"
    },
    message: {
        type: String,
        required: true,
        minlength: 10
    }
}, {
    timestamps: true
});

const Message = mongoose.model("Message", messageSchema);

module.exports = Message;
