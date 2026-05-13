import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const fileBase = import.meta.env.VITE_FILE_BASE_URL || "http://localhost:5000";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", bio: "", studyHours: 0, streak: 0, avatar: null });
  const { setUser } = useAuth();
  const { pushToast } = useToast();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/profile");
        setProfile(data);
        setForm({
          name: data.name,
          bio: data.bio,
          studyHours: data.studyHours,
          streak: data.streak,
          avatar: null
        });
      } catch (error) {
        pushToast({ type: "error", message: "Unable to load profile" });
      }
    };
    fetchProfile();
  }, [pushToast]);

  const updateProfile = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("bio", form.bio);
    formData.append("studyHours", form.studyHours);
    formData.append("streak", form.streak);
    if (form.avatar) formData.append("avatar", form.avatar);

    try {
      const { data } = await api.put("/profile", formData);
      setProfile(data);
      setUser(data);
      pushToast({ type: "success", message: "Profile updated successfully." });
    } catch (error) {
      pushToast({ type: "error", message: error.response?.data?.message || "Profile update failed" });
    }
  };

  if (!profile) return <div>Loading profile...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Profile</h2>
      <div className="glass-card flex items-center gap-4 p-4">
        <img
          className="h-20 w-20 rounded-full object-cover"
          src={
            typeof profile.avatar === "string" && profile.avatar.startsWith("http")
              ? profile.avatar
              : `${fileBase}${profile.avatar || ""}`
          }
          alt="avatar"
        />
        <div>
          <h3 className="text-lg font-semibold">{profile.name}</h3>
          <p className="text-sm text-slate-300">{profile.bio}</p>
        </div>
      </div>

      <form className="glass-card grid gap-3 p-4 md:grid-cols-2" onSubmit={updateProfile}>
        <input className="rounded-lg bg-slate-800 p-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" />
        <input className="rounded-lg bg-slate-800 p-2" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Bio" />
        <input type="number" className="rounded-lg bg-slate-800 p-2" value={form.studyHours} onChange={(e) => setForm({ ...form, studyHours: e.target.value })} placeholder="Study hours" />
        <input type="number" className="rounded-lg bg-slate-800 p-2" value={form.streak} onChange={(e) => setForm({ ...form, streak: e.target.value })} placeholder="Streak" />
        <input type="file" className="rounded-lg bg-slate-800 p-2 text-sm md:col-span-2" accept="image/*" onChange={(e) => setForm({ ...form, avatar: e.target.files[0] })} />
        <button className="rounded-lg bg-blue-600 p-2 md:col-span-2">Update Profile</button>
      </form>
    </div>
  );
};

export default ProfilePage;
