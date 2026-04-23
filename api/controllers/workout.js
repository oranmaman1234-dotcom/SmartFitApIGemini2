const User = require("../models/user");
const Workout = require("../models/workout");
const { GoogleGenerativeAI } = require("@google/generative-ai");

// 🤖 אתחול Gemini עם ה-API Key שלך
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 🏋️ יצירת תוכנית אימון עם AI
exports.generateWorkout = async (req, res) => {
    try {
        const uid = req.body.uid;

        // 1. מציאת המשתמש במסד הנתונים
        const user = await User.findOne({ firebaseUid: uid });

        if (!user) {
            return res.status(404).json({ message: "User not found in database" });
        }

        console.log(`Generating workout for user: ${uid}, Goal: ${user.goal}`);

        // 2. מודל
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // 3. פרומפט
        const prompt = `
You are a professional fitness coach.

Create a weekly workout plan.

Return ONLY valid JSON.
Do NOT include markdown.
Do NOT include backticks.
Do NOT include explanations.

The format MUST be exactly like this:

{
  "days": [
    {
      "day": 1,
      "title": "Upper Body",
      "exercises": [
        {
          "name": "Bench Press",
          "sets": "3",
          "reps": "8-12"
        }
      ]
    }
  ]
}

User details:
- Age: ${user.age}
- Gender: ${user.gender}
- Height: ${user.height}
- Weight: ${user.weight}
- Goal: ${user.goal}
- Level: ${user.level}
- Training days: ${user.trainingDays}
`;

        // 4. קריאה ל-AI
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let aiResponse = response.text();

        if (!aiResponse) {
            throw new Error("Empty response from Gemini AI");
        }

        // 🔥 ניקוי אם Gemini מתפלק עם ```json
        aiResponse = aiResponse
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        // 🔥 המרה ל-JSON אמיתי
        let cleanJson;
        try {
            cleanJson = JSON.parse(aiResponse);
        } catch (e) {
            console.error("❌ JSON parse error:", aiResponse);
            return res.status(500).json({
                message: "Invalid JSON from AI",
                raw: aiResponse
            });
        }

        // 5. שמירה במסד
        const workout = new Workout({
            userId: uid,
            goal: user.goal,
            title: `${user.goal} Workout Plan`,
            userSnapshot: {
                age: user.age,
                gender: user.gender,
                height: user.height,
                weight: user.weight,
                bmi: user.bmi,
                level: user.level,
                trainingDays: user.trainingDays
            },
            plan: cleanJson // ✅ פה התיקון הכי חשוב
        });

        await workout.save();

        // 6. החזרה ללקוח
        res.status(201).json(workout);

    } catch (error) {
        console.error("❌ generateWorkout Error:", error);

        if (error.status === 404) {
            return res.status(500).json({
                message: "Model not found",
                error: error.message
            });
        }

        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        });
    }
};

// 👤 קבלת כל התוכניות של המשתמש
exports.getUserWorkouts = async (req, res) => {
    try {
        const uid = req.params.uid || req.body.uid; // וודא איך ה-uid עובר אצלך
        const workouts = await Workout.find({ userId: uid }).sort({ createdAt: -1 });
        res.json(workouts);
    } catch (error) {
        res.status(500).json({ message: "Error fetching workouts" });
    }
};

// 📄 קבלת תוכנית ספציפית לפי ID
exports.getWorkoutById = async (req, res) => {
    try {
        const workout = await Workout.findById(req.params.id);
        if (!workout) return res.status(404).json({ message: "Workout not found" });
        res.json(workout);
    } catch (error) {
        res.status(500).json({ message: "Error fetching workout" });
    }
};

// 🗑️ מחיקת תוכנית
exports.deleteWorkout = async (req, res) => {
    try {
        await Workout.findByIdAndDelete(req.params.id);
        res.json({ message: "Workout deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting workout" });
    }
};

/**
 * פונקציה זמנית לאבחון - מריצה בדיקה אילו מודלים זמינים לך במפתח ה-API
 */
async function debugModels() {
    try {
        const models = await genAI.listModels();
        console.log("✅ Connection successful. Available models for your key:");
        models.models.forEach(m => console.log(`- ${m.name}`));
    } catch (e) {
        console.error("❌ Connection failed. Check your API Key or Internet connection.");
    }
}

// הסר את ההערה מהשורה הבאה פעם אחת כדי לראות את רשימת המודלים בטרמינל כשהשרת עולה
debugModels();