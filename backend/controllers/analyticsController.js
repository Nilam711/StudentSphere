const QuizAttempt = require("../models/QuizAttempt");
const Room = require("../models/Room");
const { isDbConnected } = require("../utils/dbState");
const { listDemoRooms } = require("../utils/devStore");

const getAnalytics = async (req, res) => {
  if (!isDbConnected()) {
    const demoRoomList = listDemoRooms();
    const activeRooms = demoRoomList.filter((r) =>
      r.participants.some((p) => String(p._id) === String(req.user._id))
    ).length;
    return res.status(200).json({
      totalStudyHours: req.user.studyHours || 0,
      streak: req.user.streak || 1,
      productivityScore: 0,
      totalQuizzes: 0,
      avgQuizScore: 0,
      activeRooms,
      weeklyProductivity: []
    });
  }
  const quizAttempts = await QuizAttempt.find({ user: req.user._id });
  const totalQuizzes = quizAttempts.length;
  const avgQuizScore =
    totalQuizzes > 0
      ? quizAttempts.reduce((acc, item) => acc + (item.score / item.total) * 100, 0) / totalQuizzes
      : 0;

  const activeRooms = await Room.countDocuments({ participants: req.user._id });

  const weeklyProductivity = [
    { day: "Mon", hours: 2, focus: 75 },
    { day: "Tue", hours: 3, focus: 82 },
    { day: "Wed", hours: 1.5, focus: 65 },
    { day: "Thu", hours: 4, focus: 91 },
    { day: "Fri", hours: 3.5, focus: 86 },
    { day: "Sat", hours: 2.5, focus: 79 },
    { day: "Sun", hours: 4.5, focus: 93 }
  ];

  return res.status(200).json({
    totalStudyHours: req.user.studyHours,
    streak: req.user.streak,
    productivityScore: Math.min(100, Math.round((req.user.studyHours + req.user.streak * 2) * 2)),
    totalQuizzes,
    avgQuizScore: Math.round(avgQuizScore),
    activeRooms,
    weeklyProductivity
  });
};

module.exports = { getAnalytics };
