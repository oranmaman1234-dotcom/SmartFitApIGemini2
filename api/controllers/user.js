const User = require("../models/user");

// 👤 יצירה או עדכון משתמש
exports.createOrUpdateUser = async (req, res) => {
    try {
        const {
            uid,
            email,
            age,
            height,
            weight,
            goal,
            level,
            trainingDays,
            gender
        } = req.body;
        console.log(uid);
        
        let user = await User.findOne({ firebaseUid: uid });
        console.log(user);
        
        if (!user) {
            user = new User({
                firebaseUid: uid,
                email,
                age,
                height,
                weight,
                goal,
                level,
                trainingDays,
                gender
            });

            await user.save();
        } else {
            Object.assign(user, req.body);
            await user.save();
        }

        res.json(user);

    } catch (error) {
        console.error("createOrUpdateUser error:", error);
        res.status(500).json({ message: "Server error" });
    }
};