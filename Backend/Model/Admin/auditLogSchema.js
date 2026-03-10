const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
    {
        userName: {
            type: String,
            required: true
        },
        userEmail: {
            type: String,
            required: true
        },
        userRole: {
            type: String,
            required: true
        },
        action: {
            type: String, // e.g., "DELETE_ROOM", "UPDATE_INVOICE", "LOGIN"
            required: true
        },
        method: {
            type: String,
            required: true
        },
        endpoint: {
            type: String,
            required: true
        },
        ipAddress: {
            type: String
        },
        timestamp: {
            type: Date,
            default: Date.now,
            immutable: true // High security: Cannot be modified once recorded
        },
        details: {
            type: mongoose.Schema.Types.Mixed // Flexible storage for request payload or ID
        }
    },
    {
        timestamps: false // We use our own immutable timestamp
    }
);

const auditLogModel = mongoose.model("AuditLog", auditLogSchema);
module.exports = auditLogModel;
