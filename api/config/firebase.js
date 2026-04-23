const admin = require("firebase-admin");

const decoded = Buffer.from(process.env.FIREBASE_KEY_BASE64, "base64").toString("utf-8");
const serviceAccount = JSON.parse(decoded);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

module.exports = admin;