import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useToast } from "../context/ToastContext";

const AttemptQuizPage = () => {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const navigate = useNavigate();
  const { pushToast } = useToast();

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const { data } = await api.get(`/quiz/${id}`);
        setQuiz(data);
        setAnswers(Array(data.questions.length).fill(0));
      } catch (error) {
        pushToast({ type: "error", message: "Quiz not found" });
        navigate("/quizzes");
      }
    };
    loadQuiz();
  }, [id, navigate, pushToast]);

  const submitQuiz = async () => {
    try {
      const { data } = await api.post("/quiz/submit", { quizId: id, answers });
      navigate("/quizzes/results", { state: data });
    } catch (error) {
      pushToast({ type: "error", message: error.response?.data?.message || "Quiz submission failed" });
    }
  };

  if (!quiz) return <div>Loading quiz...</div>;

  return (
    <div className="glass-card space-y-4 p-4">
      <h2 className="text-2xl font-bold">{quiz.title}</h2>
      {quiz.questions.map((q, qIdx) => (
        <div key={qIdx}>
          <p className="font-medium">{q.question}</p>
          <div className="mt-2 space-y-2">
            {q.options.map((option, oIdx) => (
              <label key={oIdx} className="block rounded-lg bg-slate-800 p-2">
                <input
                  type="radio"
                  name={`q-${qIdx}`}
                  className="mr-2"
                  checked={answers[qIdx] === oIdx}
                  onChange={() => {
                    const updated = [...answers];
                    updated[qIdx] = oIdx;
                    setAnswers(updated);
                  }}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      ))}
      <button className="rounded-lg bg-blue-600 px-4 py-2" onClick={submitQuiz}>
        Submit Quiz
      </button>
    </div>
  );
};

export default AttemptQuizPage;
