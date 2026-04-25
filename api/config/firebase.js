const admin = require("firebase-admin");

if (!admin.apps.length) {

    const decoded = Buffer.from(
        process.env.FIREBASE_KEY_BASE64,
        "base64"
    ).toString("utf-8");

    const serviceAccount = JSON.parse(decoded);

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });

    console.log("🔥 Firebase Admin initialized");
}

module.exports = admin;