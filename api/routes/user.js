const express = require("express");
const { createOrUpdateUser , updateUser } = require("../controllers/user");
const { verifyToken } = require("../authMiddleware");
const router = express.Router();

// 👤 יצירה או עדכון משתמש


router.post("/sync", verifyToken, createOrUpdateUser);
router.patch("/update", verifyToken, updateUser);
module.exports = router;