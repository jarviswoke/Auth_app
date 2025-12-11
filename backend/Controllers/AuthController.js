const bcrypt = require('bcrypt');
const UserModel = require('../Models/user');

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Check if user already exists
        const user = await UserModel.findOne({ email });
        if (user) {
            return res.status(409).json({
                message: 'User already exists, you can login',
                success: false
            });
        }
        // new user
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new UserModel({
            name,
            email,
            password: hashedPassword
        });

        // Save user
        await newUser.save();
        return res.status(201).json({
            message: "Signup Successfully...",
            success: true
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal server error...",
            success: false
        });
    }
};

module.exports = { signup };
