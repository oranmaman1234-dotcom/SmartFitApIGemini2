const express = require("express");
const { createOrUpdateUser } = require("../controllers/user");

const router = express.Router();

// 👤 יצירה או עדכון משתמש
router.post("/sync", createOrUpdateUser);

module.exports = router;