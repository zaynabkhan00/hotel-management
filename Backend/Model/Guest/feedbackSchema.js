const mongoose = require("mongoose");

const feedbackSchema = mongoose.Schema({
    guestName: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ["Room", "Service", "Food", "Cleanliness", "General"],
        default: "General"
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    message: {
        type: String,
        required: true,
        minlength: 10,
    }
}, {
    timestamps: true
});

const Feedback = mongoose.model("Feedback", feedbackSchema);

module.exports = Feedback;