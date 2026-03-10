const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },

        email: { type: String, required: true },

        password: { type: String, required: true },

        status: { type: String, default: "InActive" },
        role: { type: String, required: true, enum: ["Admin", "User", "Staff", "Guest", "Receptionist", "Housekeeping", "Concierge"] },

        phoneNumber: { type: String },
        address: { type: String },
        idProof: { type: String }, // For guests/staff
        preferences: { type: String }, // For guests

        image: { type: String, default: null },

        // Password Reset Fields
        resetPasswordToken: { type: String, default: null },
        resetPasswordExpires: { type: Date, default: null }
    },
    { timestamps: true }
);
const userModel = mongoose.model("User", userSchema);
module.exports = userModel;