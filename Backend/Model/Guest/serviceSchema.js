const mongoose = require("mongoose");

const serviceSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    icon: {
        type: String, // lucide icon name
        required: true
    },
    image: {
        type: String, // image filename/url
        required: true
    },
    features: [{
        type: String
    }],
    category: {
        type: String,
        enum: ["Wellness & Vitality", "Business & Occasions", "Gastronomy", "General"],
        default: "General"
    },
    isFeatured: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

const Service = mongoose.model("Service", serviceSchema);

module.exports = Service;
