const express = require("express");

const {
    generateWorkout,
    getUserWorkouts,
    getWorkoutById,
    deleteWorkout
} = require("../controllers/workout");

const { verifyToken } = require("../authMiddleware");

const router = express.Router();


// 🤖 יצירת תוכנית אימון עם AI
router.post("/generate", verifyToken, generateWorkout);


// 👤 כל התוכניות של המשתמש המחובר
router.get("/my", verifyToken, getUserWorkouts);


// 📄 תוכנית לפי ID
router.get("/:id", verifyToken, getWorkoutById);


// 🗑️ מחיקת תוכנית
router.delete("/:id", verifyToken, deleteWorkout);


module.exports = router;