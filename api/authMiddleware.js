const admin = require("./config/firebase");

exports.verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        const decoded = await admin.auth().verifyIdToken(token);

        req.user = decoded; // uid, email וכו'
        next();

    } catch (err) {
        console.error("Auth error:", err);
        res.status(401).json({ message: "Unauthorized" });
    }
};