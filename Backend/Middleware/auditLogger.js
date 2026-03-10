const auditLogModel = require("../Model/Admin/auditLogSchema");
const jwt = require("jsonwebtoken");

const auditLogger = async (req, res, next) => {
    // Only log state-changing operations or specific critical reads
    if (['POST', 'PUT', 'DELETE'].includes(req.method)) {

        // Finalize the response capture
        const originalSend = res.send;
        res.send = function (data) {
            res.send = originalSend;

            // Extract user from token (if available)
            let userInfo = { name: "System/Unauthenticated", email: "N/A", role: "N/A" };
            const authHeader = req.headers.authorization;

            if (authHeader) {
                try {
                    const token = authHeader.split(' ')[1];
                    const decoded = jwt.verify(token, "USER_SECRET_KEY");
                    userInfo = {
                        name: decoded.userName,
                        email: decoded.userEmail,
                        role: decoded.userRole
                    };
                } catch (err) {
                    // Ignore decoding errors for logging
                }
            }

            // Create immutable entry in the ledger
            auditLogModel.create({
                userName: userInfo.name,
                userEmail: userInfo.email,
                userRole: userInfo.role,
                action: `${req.method}_${req.originalUrl.split('/')[1].toUpperCase()}`,
                method: req.method,
                endpoint: req.originalUrl,
                ipAddress: req.ip,
                details: req.body
            }).catch(e => console.error("Fortification ledger failure:", e));

            return res.send(data);
        };
    }
    next();
};

module.exports = auditLogger;
