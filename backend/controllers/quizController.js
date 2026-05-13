const Quiz = require("../models/Quiz");
const QuizAttempt = require("../models/QuizAttempt");
const { isDbConnected } = require("../utils/dbState");

const createQuiz = async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ message: "Database is unavailable. Configure MONGO_URI to create quizzes." });
  }
  const { title, questions } = req.body;
  if (!title || !questions || !Array.isArray(questions) || !questions.length) {
    return res.status(400).json({ message: "Title and questions are required" });
  }

  const quiz = await Quiz.create({
    title,
    questions,
    createdBy: req.user._id
  });
  return res.status(201).json(quiz);
};

const getQuizzes = async (req, res) => {
  if (!isDbConnected()) {
    return res.status(200).json([]);
  }
  const quizzes = await Quiz.find().populate("createdBy", "name").sort({ createdAt: -1 });
  return res.status(200).json(quizzes);
};

const getQuizById = async (req, res) => {
  if (!isDbConnected()) {
    return res.status(404).json({ message: "Quiz not found" });
  }
  const quiz = await Quiz.findById(req.params.id).populate("createdBy", "name");
  if (!quiz) {
    return res.status(404).json({ message: "Quiz not found" });
  }
  return res.status(200).json(quiz);
};

const submitQuiz = async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ message: "Database is unavailable. Configure MONGO_URI to submit quiz answers." });
  }
  const { quizId, answers } = req.body;
  if (!quizId || !Array.isArray(answers)) {
    return res.status(400).json({ message: "Quiz id and answers are required" });
  }

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    return res.status(404).json({ message: "Quiz not found" });
  }

  let score = 0;
  quiz.questions.forEach((q, index) => {
    if (answers[index] === q.correctAnswer) score += 1;
  });

  const attempt = await QuizAttempt.create({
    quiz: quiz._id,
    user: req.user._id,
    score,
    total: quiz.questions.length
  });

  return res.status(200).json({
    message: "Quiz submitted",
    score,
    total: quiz.questions.length,
    attempt
  });
};

const quizHistory = async (req, res) => {
  if (!isDbConnected()) {
    return res.status(200).json([]);
  }
  const history = await QuizAttempt.find({ user: req.user._id })
    .populate("quiz", "title")
    .sort({ createdAt: -1 });
  return res.status(200).json(history);
};

const leaderboard = async (req, res) => {
  if (!isDbConnected()) {
    return res.status(200).json([]);
  }
  const board = await QuizAttempt.aggregate([
    {
      $group: {
        _id: "$user",
        totalScore: { $sum: "$score" },
        attempts: { $sum: 1 }
      }
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user"
      }
    },
    {
      $unwind: "$user"
    },
    {
      $project: {
        _id: 1,
        totalScore: 1,
        attempts: 1,
        name: "$user.name"
      }
    },
    { $sort: { totalScore: -1 } },
    { $limit: 10 }
  ]);
  return res.status(200).json(board);
};

module.exports = { createQuiz, getQuizzes, getQuizById, submitQuiz, quizHistory, leaderboard };
