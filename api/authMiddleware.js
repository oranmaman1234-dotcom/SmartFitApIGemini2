const admin = require("firebase-admin");

const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        console.log(req.headers.authorization);
        console.log(req.user);

        if (!token) {
            return res.status(401).json({ message: "No token" });
        }

        const decodedToken = await admin.auth().verifyIdToken(token);

        req.user = {
            uid: decodedToken.uid,
            email: decodedToken.email
        };

        next();

    } catch (err) {
        console.error("verifyToken error:", err);
        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = { verifyToken };