const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../../models/user-model");

exports.registerUser = async (data) => {
    const hashed = await bcrypt.hash(data.password, 10);

    return await User.create({
        email: data.email,
        password: hashed
    });
};

exports.loginUser = async (email, password) => {
    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error("Invalid credentials");

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return {
        token,
        user: {
            id: user._id,
            email: user.email,
            role: user.role
        }
    };
};