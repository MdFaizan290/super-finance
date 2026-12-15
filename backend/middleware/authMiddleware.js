const User = require("../models/user");

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token) {
            return res.status(401).json({ message: "Token Not Found / Please log in to continue" });
        }

        const user = await User.findOne({ token });
        if (!user) {
            return res.status(401).json({ message: "User Not Found / Invalid or expired token, Please log in again" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Authentication error:", error.message);
        return res.status(500).json({ message: "Something went wrong. Please try again.", });
    }
}

module.exports = authMiddleware;
