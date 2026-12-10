
const jwt = require("jsonwebtoken");

const middleware = (req, res, next) => {
    try {
        const auth = req.headers.authorization;

        if (!auth || !auth.startsWith("Bearer ")) {
            return res.status(401).send({
                message: "Unauthorized. Token required."
            });
        }

        const token = auth.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;
        next();

    } catch (err) {
        return res.status(401).send({
            message: "Invalid or expired token"
        });
    }
};

const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).send({
            message: "Only admins are allowed"
        });
    }

    next();
};

module.exports = { middleware, adminMiddleware };
