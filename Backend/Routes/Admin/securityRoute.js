const express = require("express");
const router = express.Router();
const auditLogModel = require("../../Model/Admin/auditLogSchema");
const { verifyToken, authorizeRoles } = require("../../Middleware/auth");

// Manifest Audit Ledger for Administrative Commanders
router.get("/audit-logs", verifyToken, authorizeRoles("Admin"), async (req, res) => {
    try {
        const logs = await auditLogModel.find().sort({ timestamp: -1 }).limit(100);
        res.status(200).send({
            success: "Security ledger manifested successfully",
            data: logs
        });
    } catch (e) {
        res.status(500).send({
            message: "Security manifestation failure",
            error: e.message
        });
    }
});

module.exports = router;
