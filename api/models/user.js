const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firebaseUid: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true
    },
    name: {
        type: String,
        trim: true,
        default: ""
    },

    gender: {
        type: String,
        enum: ["male", "female"]
    },

    trainingDays: {
        type: Number,
        min: 1,
        max: 7
    },

    level: {
        type: String,
        enum: ["beginner", "intermediate", "advanced"],
        default: "beginner"
    },

    age: {
        type: Number
    },

    height: {
        type: Number // cm
    },

    weight: {
        type: Number // kg
    },

    goal: {
        type: String,
        enum: ["muscle gain", "fat loss", "fitness", "strength"]
    }

}, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});


// 🔥 BMI מחושב אוטומטית (לא נשמר ב־DB)
userSchema.virtual("bmi").get(function () {
    if (!this.height || !this.weight) return null;

    const heightInMeters = this.height / 100;
    return Number((this.weight / (heightInMeters * heightInMeters)).toFixed(2));
});

module.exports = mongoose.model("User", userSchema);