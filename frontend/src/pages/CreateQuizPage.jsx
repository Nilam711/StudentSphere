import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useToast } from "../context/ToastContext";

const emptyQuestion = { question: "", options: ["", "", "", ""], correctAnswer: 0 };

const CreateQuizPage = () => {
  const [quizForm, setQuizForm] = useState({ title: "", questions: [emptyQuestion] });
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const createQuiz = async (e) => {
    e.preventDefault();
    try {
      await api.post("/quiz/create", quizForm);
      pushToast({ type: "success", message: "Quiz created successfully." });
      navigate("/quizzes");
    } catch (error) {
      pushToast({ type: "error", message: error.response?.data?.message || "Quiz creation failed" });
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Create Quiz</h2>
      <form className="glass-card space-y-3 p-4" onSubmit={createQuiz}>
        <input className="w-full rounded-lg bg-slate-800 p-2" placeholder="Quiz title" value={quizForm.title} onChange={(e) => setQuizForm({ ...quizForm, title: e.target.value })} />
        <input className="w-full rounded-lg bg-slate-800 p-2" placeholder="Question" value={quizForm.questions[0].question} onChange={(e) => setQuizForm({ ...quizForm, questions: [{ ...quizForm.questions[0], question: e.target.value }] })} />
        {quizForm.questions[0].options.map((option, idx) => (
          <input key={idx} className="w-full rounded-lg bg-slate-800 p-2" placeholder={`Option ${idx + 1}`} value={option} onChange={(e) => {
            const updated = [...quizForm.questions[0].options];
            updated[idx] = e.target.value;
            setQuizForm({ ...quizForm, questions: [{ ...quizForm.questions[0], options: updated }] });
          }} />
        ))}
        <select className="w-full rounded-lg bg-slate-800 p-2" value={quizForm.questions[0].correctAnswer} onChange={(e) => setQuizForm({ ...quizForm, questions: [{ ...quizForm.questions[0], correctAnswer: Number(e.target.value) }] })}>
          <option value={0}>Correct option 1</option>
          <option value={1}>Correct option 2</option>
          <option value={2}>Correct option 3</option>
          <option value={3}>Correct option 4</option>
        </select>
        <button className="rounded-lg bg-blue-600 px-4 py-2">Create Quiz</button>
      </form>
    </div>
  );
};

export default CreateQuizPage;
