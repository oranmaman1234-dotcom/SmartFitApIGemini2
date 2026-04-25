const admin = require("../api/config/firebase");

const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "No token" });
        }

        const token = authHeader.replace("Bearer ", "");

        const decoded = await admin.auth().verifyIdToken(token);

        req.user = {
            uid: decoded.uid,
            email: decoded.email
        };

        next();

    } catch (err) {
        console.error("verifyToken error:", err);
        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = { verifyToken };