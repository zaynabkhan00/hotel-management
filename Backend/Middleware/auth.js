const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies?.userToken;

    if (!token) {
        return res.status(401).send({ message: "Access Denied: No Token Provided" });
    }

    try {
        const verified = jwt.verify(token, "USER_SECRET_KEY");
        req.user = verified;
        next();
    } catch (err) {
        res.status(403).send({ message: "Invalid Token" });
    }
};

const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.userRole)) {
            return res.status(403).send({
                message: `Access Denied: Role '${req.user.userRole}' is not authorized to access this resource`
            });
        }
        next();
    };
};

module.exports = { verifyToken, authorizeRoles };
