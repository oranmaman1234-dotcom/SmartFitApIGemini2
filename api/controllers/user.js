const User = require("../models/user");

// 👤 יצירה או עדכון משתמש (UPSERT)
exports.createOrUpdateUser = async (req, res) => {
    try {
        const uid = req.user.uid;
        const email = req.user.email;

        const {
            name,
            age,
            height,
            weight,
            goal,
            level,
            trainingDays,
            gender
        } = req.body || {};

        let user = await User.findOne({ firebaseUid: uid });

        if (!user) {
            user = new User({
                firebaseUid: uid,
                email,
                name,
                age,
                height,
                weight,
                goal,
                level,
                trainingDays,
                gender
            });
        } else {
            user.name = name ?? user.name;
            user.age = age ?? user.age;
            user.height = height ?? user.height;
            user.weight = weight ?? user.weight;
            user.goal = goal ?? user.goal;
            user.level = level ?? user.level;
            user.trainingDays = trainingDays ?? user.trainingDays;
            user.gender = gender ?? user.gender;
        }

        await user.save();

        console.log(user);
        
        res.json(user);

    } catch (error) {
        console.error("createOrUpdateUser error:", error);
        res.status(500).json({ message: "Server error" });
    }
};
exports.updateUser = async (req, res) => {
    try {
        const uid = req.user.uid;

        const user = await User.findOne({ firebaseUid: uid });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const {
            name,
            age,
            height,
            weight,
            goal,
            level,
            trainingDays,
            gender
        } = req.body;

        user.name = name ?? user.name;
        user.age = age ?? user.age;
        user.height = height ?? user.height;
        user.weight = weight ?? user.weight;
        user.goal = goal ?? user.goal;
        user.level = level ?? user.level;
        user.trainingDays = trainingDays ?? user.trainingDays;
        user.gender = gender ?? user.gender;

        await user.save();

        res.json(user);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Update failed" });
    }
};

exports.getUserByFirebaseUid = async (req, res) => {
    try {
        const uid = req.user.uid;
console.log(uid);

        const user = await User.findOne({ firebaseUid: uid });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);

    } catch (err) {
        console.error("getUserByFirebaseUid error:", err);
        res.status(500).json({ message: "Server error" });
    }
};