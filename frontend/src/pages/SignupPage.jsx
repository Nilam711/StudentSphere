import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const SignupPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(formData);
      pushToast({ type: "success", message: "Account created successfully." });
      const next = searchParams.get("next");
      const safeNext = next && next.startsWith("/") && !next.startsWith("//");
      navigate(safeNext ? next : "/", { replace: true });
    } catch (err) {
      const message = err.response?.data?.message || "Signup failed";
      setError(message);
      pushToast({ type: "error", message });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <form className="glass-card w-full max-w-md space-y-4 p-6" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold text-blue-400">Create your account</h2>
        {error && <p className="rounded bg-red-900/50 p-2 text-sm text-red-200">{error}</p>}
        <input placeholder="Name" className="w-full rounded-lg bg-slate-800 p-3" onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
        <input type="email" placeholder="Email" className="w-full rounded-lg bg-slate-800 p-3" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
        <input type="password" placeholder="Password" className="w-full rounded-lg bg-slate-800 p-3" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
        <button className="w-full rounded-lg bg-blue-600 p-3 font-semibold hover:bg-blue-700">Sign up</button>
        <p className="text-sm text-slate-300">
          Already have an account?{" "}
          <Link
            className="text-blue-400"
            to={
              searchParams.get("next")
                ? `/login?next=${encodeURIComponent(searchParams.get("next"))}`
                : "/login"
            }
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignupPage;
