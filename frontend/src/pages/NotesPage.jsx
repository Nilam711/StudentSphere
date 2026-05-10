import { useEffect, useState } from "react";
import api from "../services/api";
import { useToast } from "../context/ToastContext";

const fileBase = import.meta.env.VITE_FILE_BASE_URL || "http://localhost:5000";

const NotesPage = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ title: "", subject: "", file: null });
  const { pushToast } = useToast();

  const loadNotes = async (query = "") => {
    const { data } = await api.get(`/notes?search=${query}`);
    setNotes(data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const uploadNote = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("subject", form.subject);
      formData.append("file", form.file);
      await api.post("/notes/upload", formData);
      setForm({ title: "", subject: "", file: null });
      pushToast({ type: "success", message: "Note uploaded successfully." });
      loadNotes(search);
    } catch (error) {
      pushToast({ type: "error", message: error.response?.data?.message || "Note upload failed" });
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Shared Notes</h2>
      <form className="glass-card grid gap-3 p-4 md:grid-cols-4" onSubmit={uploadNote}>
        <input className="rounded-lg bg-slate-800 p-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="rounded-lg bg-slate-800 p-2" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <input type="file" className="rounded-lg bg-slate-800 p-2 text-sm" accept=".pdf,.doc,.docx,.txt" onChange={(e) => setForm({ ...form, file: e.target.files[0] })} />
        <button className="rounded-lg bg-blue-600 px-4 py-2">Upload</button>
      </form>
      <input className="w-full rounded-xl bg-slate-800 p-3" placeholder="Search notes by title or subject..." value={search} onChange={(e) => setSearch(e.target.value)} onKeyUp={() => loadNotes(search)} />
      <div className="grid gap-4 md:grid-cols-2">
        {notes.map((note) => (
          <div key={note._id} className="glass-card p-4">
            <h3 className="font-semibold">{note.title}</h3>
            <p className="text-sm text-blue-300">{note.subject}</p>
            <a className="mt-3 inline-block rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700" href={`${fileBase}${note.fileUrl}`} target="_blank" rel="noreferrer">
              Download Note
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesPage;
