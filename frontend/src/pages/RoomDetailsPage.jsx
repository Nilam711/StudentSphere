import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import PomodoroTimer from "../components/PomodoroTimer";

const jitsiRoomNameFromId = (roomId) => {
  const core = String(roomId).replace(/[^a-zA-Z0-9]/g, "").slice(0, 48);
  const suffix = core.length >= 6 ? core : `room${String(roomId).replace(/\W/g, "").slice(0, 20)}`;
  return `StudySphere${suffix}`.replace(/[^a-zA-Z0-9]/g, "").slice(0, 60) || "StudySphereRoom";
};

const RoomDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { pushToast } = useToast();
  const [room, setRoom] = useState(null);
  const [loadError, setLoadError] = useState("");

  const loadRoom = useCallback(async () => {
    if (!id) return;
    try {
      const { data } = await api.get(`/rooms/${id}`);
      setRoom(data);
      setLoadError("");
    } catch {
      setLoadError("Unable to load this room. It may have been removed.");
      setRoom(null);
    }
  }, [id]);

  useEffect(() => {
    loadRoom();
  }, [loadRoom]);

  const inviteUrl = useMemo(() => `${window.location.origin}/join-room/${id}`, [id]);

  const jitsiRoom = room ? jitsiRoomNameFromId(room._id) : "";

  const openJitsi = (videoOn) => {
    const display = encodeURIComponent(user?.name || "StudySphere member");
    const base = `https://meet.jit.si/${jitsiRoom}`;
    const hash = `#userInfo.displayName="${display}"&config.prejoinPageEnabled=false&config.startWithVideoMuted=${videoOn ? "false" : "true"}`;
    window.open(`${base}${hash}`, "_blank", "noopener,noreferrer");
  };

  const copyInvite = async () => {
    const text = `Join my StudySphere room: ${inviteUrl}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "StudySphere room", text, url: inviteUrl });
        pushToast({ type: "success", message: "Share sheet opened." });
        return;
      }
      await navigator.clipboard.writeText(inviteUrl);
      pushToast({ type: "success", message: "Invite link copied to clipboard." });
    } catch {
      pushToast({ type: "error", message: "Could not copy or share the link." });
    }
  };

  const leaveRoom = async () => {
    try {
      await api.post(`/rooms/leave/${id}`);
      pushToast({ type: "success", message: "You left the room." });
      navigate("/rooms");
    } catch (err) {
      pushToast({ type: "error", message: err.response?.data?.message || "Could not leave room." });
    }
  };

  if (loadError) {
    return (
      <div className="space-y-4">
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">{loadError}</p>
        <button type="button" className="rounded-lg bg-brand-600 px-4 py-2 text-white" onClick={() => navigate("/rooms")}>
          Back to rooms
        </button>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="text-blue-900">
        <p>Loading room…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-card space-y-4 border-blue-100 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-blue-950">{room.roomName}</h2>
            <p className="text-brand-600">{room.topic}</p>
            <p className="mt-3 text-blue-900/90">{room.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700" onClick={copyInvite}>
              Copy / share invite
            </button>
            <button type="button" className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-medium text-blue-900 hover:bg-blue-50" onClick={() => openJitsi(true)}>
              Video call
            </button>
            <button type="button" className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-medium text-blue-900 hover:bg-blue-50" onClick={() => openJitsi(false)}>
              Audio call
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3 text-sm text-blue-900">
          <p className="font-medium">Invite link (share with your group)</p>
          <p className="mt-1 break-all font-mono text-xs text-blue-800">{inviteUrl}</p>
          <p className="mt-2 text-xs text-blue-700/80">
            Anyone with this link can sign in (or sign up) and join this room. Calls open in a new tab (Jitsi Meet).
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-blue-950">Active participants ({room.participants?.length ?? 0})</h3>
          <ul className="mt-2 space-y-1 text-sm text-blue-900">
            {(room.participants || []).map((participant) => (
              <li key={participant._id} className="rounded-lg border border-blue-100 bg-white px-3 py-2">
                <span className="font-medium">{participant.name}</span>
                {participant.email ? <span className="text-blue-600"> — {participant.email}</span> : null}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-lg border border-red-200 bg-white px-3 py-2 text-sm text-red-600 hover:bg-red-50" onClick={leaveRoom}>
            Leave room
          </button>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold text-blue-950">Room focus timer</h3>
        <PomodoroTimer />
      </div>
    </div>
  );
};

export default RoomDetailsPage;
