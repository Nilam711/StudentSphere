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
      <h2 className="text-2xl font-bold text-blue-900">Shared Notes</h2>
      <form className="glass-card grid gap-3 border-blue-100 p-4 md:grid-cols-4" onSubmit={uploadNote}>
        <input className="rounded-lg border border-blue-200 bg-white p-2 text-blue-950 placeholder:text-blue-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="rounded-lg border border-blue-200 bg-white p-2 text-blue-950 placeholder:text-blue-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <input type="file" className="rounded-lg border border-blue-200 bg-blue-50/50 p-2 text-sm file:mr-2 file:rounded file:border-0 file:bg-brand-600 file:px-2 file:py-1 file:text-white" accept=".pdf,.doc,.docx,.txt" onChange={(e) => setForm({ ...form, file: e.target.files[0] })} />
        <button type="submit" className="rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700">Upload</button>
      </form>
      <input
        className="w-full rounded-xl border border-blue-200 bg-white p-3 text-blue-950 placeholder:text-blue-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
        placeholder="Search notes by title or subject..."
        value={search}
        onChange={(e) => {
          const value = e.target.value;
          setSearch(value);
          loadNotes(value);
        }}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {notes.map((note) => (
          <div key={note._id} className="glass-card border-blue-100 p-4">
            <h3 className="font-semibold text-blue-950">{note.title}</h3>
            <p className="text-sm text-brand-600">{note.subject}</p>
            <a className="mt-3 inline-block rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-900 hover:bg-blue-100" href={`${fileBase}${note.fileUrl}`} target="_blank" rel="noreferrer">
              Download Note
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesPage;
