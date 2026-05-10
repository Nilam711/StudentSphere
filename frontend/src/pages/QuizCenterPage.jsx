import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useToast } from "../context/ToastContext";

const QuizCenterPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [history, setHistory] = useState([]);
  const [board, setBoard] = useState([]);
  const { pushToast } = useToast();

  const loadData = async () => {
    try {
      const [quizRes, historyRes, boardRes] = await Promise.all([
        api.get("/quiz"),
        api.get("/quiz/history"),
        api.get("/quiz/leaderboard")
      ]);
      setQuizzes(quizRes.data);
      setHistory(historyRes.data);
      setBoard(boardRes.data);
    } catch (error) {
      pushToast({ type: "error", message: "Unable to load quizzes" });
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Quiz Center</h2>
        <Link to="/quizzes/create" className="rounded-lg bg-blue-600 px-4 py-2 text-sm">
          Create Quiz
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-card p-4">
          <h3 className="mb-3 font-semibold">Available Quizzes</h3>
          {quizzes.map((quiz) => (
            <Link
              key={quiz._id}
              className="mb-2 block w-full rounded-lg bg-slate-800 p-2 text-left"
              to={`/quizzes/attempt/${quiz._id}`}
            >
              {quiz.title}
            </Link>
          ))}
        </div>
        <div className="glass-card p-4">
          <h3 className="mb-3 font-semibold">Quiz History</h3>
          {history.map((attempt) => (
            <p key={attempt._id} className="mb-2 text-sm text-slate-300">{attempt.quiz?.title}: {attempt.score}/{attempt.total}</p>
          ))}
        </div>
      </div>
      <div className="glass-card p-4">
        <h3 className="mb-3 font-semibold">Leaderboard</h3>
        {board.map((entry, index) => (
          <p key={entry._id} className="mb-2 text-sm text-slate-300">
            #{index + 1} {entry.name} - {entry.totalScore} points ({entry.attempts} attempts)
          </p>
        ))}
        {!board.length && <p className="text-sm text-slate-400">No scores yet.</p>}
      </div>
    </div>
  );
};

export default QuizCenterPage;
