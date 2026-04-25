const express = require("express");
const { createOrUpdateUser , updateUser,getUserByFirebaseUid } = require("../controllers/user");
const { verifyToken } = require("../authMiddleware");
const router = express.Router();

// 👤 יצירה או עדכון משתמש


router.post("/sync", verifyToken, createOrUpdateUser);
router.patch("/update", verifyToken, updateUser);
router.get("/me", verifyToken, getUserByFirebaseUid);
module.exports = router;