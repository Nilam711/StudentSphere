import { Link, useLocation } from "react-router-dom";

const QuizResultsPage = () => {
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="glass-card p-4">
        <p className="text-slate-300">No quiz result available yet.</p>
        <Link to="/quizzes" className="mt-3 inline-block rounded-lg bg-blue-600 px-3 py-2">
          Back to Quiz Center
        </Link>
      </div>
    );
  }

  const percent = Math.round((state.score / state.total) * 100);

  return (
    <div className="glass-card p-5">
      <h2 className="text-2xl font-bold">Quiz Results</h2>
      <p className="mt-3 text-lg text-blue-300">
        You scored {state.score}/{state.total} ({percent}%)
      </p>
      <Link to="/quizzes" className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2">
        Back to Quiz Center
      </Link>
    </div>
  );
};

export default QuizResultsPage;
