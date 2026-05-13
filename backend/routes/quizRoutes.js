const express = require("express");
const {
  createQuiz,
  getQuizzes,
  getQuizById,
  submitQuiz,
  quizHistory,
  leaderboard
} = require("../controllers/quizController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getQuizzes);
router.get("/history", protect, quizHistory);
router.get("/leaderboard", protect, leaderboard);
router.get("/:id", protect, getQuizById);
router.post("/create", protect, createQuiz);
router.post("/submit", protect, submitQuiz);

module.exports = router;
