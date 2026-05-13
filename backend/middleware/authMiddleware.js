const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { isDbConnected } = require("../utils/dbState");
const { findDemoUserById, sanitizeUser } = require("../utils/devStore");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, token missing" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!isDbConnected()) {
      const demoUser = findDemoUserById(decoded.id);
      if (!demoUser) {
        return res.status(401).json({ message: "User no longer exists" });
      }
      req.user = sanitizeUser(demoUser);
      return next();
    }

    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User no longer exists" });
    }
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = { protect };
