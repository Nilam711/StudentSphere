const User = require("../models/User");
const { isDbConnected } = require("../utils/dbState");
const { findDemoUserById, sanitizeUser } = require("../utils/devStore");

const getProfile = async (req, res) => {
  return res.status(200).json(req.user);
};

const updateProfile = async (req, res) => {
  const { name, bio, studyHours, streak } = req.body;

  if (!isDbConnected()) {
    const demoUser = findDemoUserById(req.user._id);
    if (!demoUser) {
      return res.status(404).json({ message: "User not found" });
    }
    demoUser.name = name || demoUser.name;
    demoUser.bio = bio || demoUser.bio;
    demoUser.studyHours = studyHours ?? demoUser.studyHours;
    demoUser.streak = streak ?? demoUser.streak;
    if (req.file) {
      demoUser.avatar = `/uploads/${req.file.filename}`;
    }
    return res.status(200).json(sanitizeUser(demoUser));
  }

  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name || user.name;
  user.bio = bio || user.bio;
  user.studyHours = studyHours ?? user.studyHours;
  user.streak = streak ?? user.streak;

  if (req.file) {
    user.avatar = `/uploads/${req.file.filename}`;
  }

  await user.save();
  return res.status(200).json(user);
};

module.exports = { getProfile, updateProfile };
