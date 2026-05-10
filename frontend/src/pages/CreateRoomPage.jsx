import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const CreateRoomPage = () => {
  const [form, setForm] = useState({ roomName: "", topic: "", description: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/rooms/create", form);
      navigate("/rooms");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create room");
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Create Room</h2>
      <form className="glass-card space-y-3 p-4" onSubmit={handleSubmit}>
        {error && <p className="rounded bg-red-900/50 p-2 text-sm text-red-200">{error}</p>}
        <input className="w-full rounded-lg bg-slate-800 p-2" placeholder="Room title" onChange={(e) => setForm({ ...form, roomName: e.target.value })} />
        <input className="w-full rounded-lg bg-slate-800 p-2" placeholder="Topic" onChange={(e) => setForm({ ...form, topic: e.target.value })} />
        <textarea className="w-full rounded-lg bg-slate-800 p-2" placeholder="Description" onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="rounded-lg bg-blue-600 px-4 py-2">Create Room</button>
      </form>
    </div>
  );
};

export default CreateRoomPage;
