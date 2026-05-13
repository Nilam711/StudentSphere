import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useToast } from "../context/ToastContext";

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const { pushToast } = useToast();

  const loadRooms = async () => {
    const { data } = await api.get("/rooms");
    setRooms(data);
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const joinRoom = async (rid) => {
    try {
      await api.post(`/rooms/join/${rid}`);
      await loadRooms();
      pushToast({ type: "success", message: "Joined room." });
    } catch (err) {
      pushToast({ type: "error", message: err.response?.data?.message || "Could not join room." });
    }
  };

  const copyInvite = async (rid) => {
    const url = `${window.location.origin}/join-room/${rid}`;
    try {
      await navigator.clipboard.writeText(url);
      pushToast({ type: "success", message: "Invite link copied." });
    } catch {
      pushToast({ type: "error", message: "Could not copy link." });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-blue-950">Study Rooms</h2>
        <Link to="/rooms/create" className="rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700">
          Create room
        </Link>
      </div>

      <p className="text-sm text-blue-900/85">
        Create a room, then use <strong>Invite link</strong> so classmates can open it — they&apos;ll log in and join automatically. Inside a room you can start a shared <strong>video</strong> or <strong>audio</strong> call and use the <strong>room timer</strong>.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {rooms.map((room) => (
          <div key={room._id} className="glass-card border-blue-100 p-4">
            <h3 className="text-lg font-semibold text-blue-950">{room.roomName}</h3>
            <p className="text-sm text-brand-600">{room.topic}</p>
            <p className="mt-2 text-sm text-blue-900/90">{room.description}</p>
            <p className="mt-2 text-xs font-medium text-blue-800">
              Active participants: {room.participants?.length ?? 0}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700" onClick={() => joinRoom(room._id)}>
                Join room
              </button>
              <button type="button" className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-medium text-blue-900 hover:bg-blue-50" onClick={() => copyInvite(room._id)}>
                Copy invite link
              </button>
              <Link className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-900 hover:bg-blue-100" to={`/rooms/${room._id}`}>
                Open room
              </Link>
            </div>
          </div>
        ))}
      </div>

      {rooms.length === 0 && (
        <p className="rounded-xl border border-dashed border-blue-200 bg-blue-50/50 p-6 text-center text-blue-800">
          No rooms yet. Create one and share the invite link with your study group.
        </p>
      )}
    </div>
  );
};

export default RoomsPage;
