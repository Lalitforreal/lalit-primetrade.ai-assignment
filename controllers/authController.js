const authService = require("../modules/auth/auth.service");

exports.register = async (req, res, next) => {
    try {
        const user = await authService.registerUser(req.body);
        res.status(201).json({ success: true, data: user });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const data = await authService.loginUser(
            req.body.email,
            req.body.password
        );
        res.json({ success: true, data });
    } catch (err) {
        next(err);
    }
};