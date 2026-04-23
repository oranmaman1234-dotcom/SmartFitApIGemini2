const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({

    // 🔗 קשר למשתמש
    userId: {
        type: String, // firebase UID
        required: true
    },

    // 🏷️ שם לתוכנית
    title: {
        type: String,
        default: "Workout Plan"
    },

    // 🎯 מטרה
    goal: {
        type: String,
        enum: ["muscle gain", "fat loss", "fitness", "strength"],
        required: true
    },

    // 🧠 snapshot של המשתמש בזמן יצירת התוכנית
    userSnapshot: {
        age: Number,
        height: Number,
        weight: Number,
        bmi: Number,
        level: String,
        trainingDays: Number,
        gender: String
    },

    // 🤖 פלט מה-AI
    plan: {
    days: [
        {
            day: Number,
            title: String,
            exercises: [
                {
                    name: String,
                    sets: String,
                    reps: String
                }
            ]
        }
    ]
},

    // 📅 זמן יצירה
    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Workout", workoutSchema);