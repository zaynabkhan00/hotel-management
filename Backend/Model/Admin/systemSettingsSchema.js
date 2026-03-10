const mongoose = require("mongoose");

const systemSettingsSchema = mongoose.Schema({
    taxRate: {
        type: Number,
        default: 10
    },
    currency: {
        type: String,
        default: "USD"
    },
    policies: [{
        type: String
    }],
    supportEmail: {
        type: String,
        default: "support@hotel.com"
    },
    supportPhone: {
        type: String,
        default: "+1-800-HOTEL"
    }
}, {
    timestamps: true
});

const SystemSettings = mongoose.model("SystemSettings", systemSettingsSchema);

module.exports = SystemSettings;
