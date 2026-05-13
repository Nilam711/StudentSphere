import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import api from "../services/api";

const RoomJoinPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { pushToast } = useToast();

  useEffect(() => {
    if (!roomId) return;
    if (loading) return;

    if (!user) {
      const next = `/join-room/${roomId}`;
      navigate(`/login?next=${encodeURIComponent(next)}`, { replace: true });
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        await api.post(`/rooms/join/${roomId}`);
        if (!cancelled) {
          pushToast({ type: "success", message: "You joined the study room." });
          navigate(`/rooms/${roomId}`, { replace: true });
        }
      } catch (err) {
        if (cancelled) return;
        pushToast({
          type: "error",
          message: err.response?.data?.message || "Could not join this room."
        });
        navigate("/rooms", { replace: true });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [loading, user, roomId, navigate, pushToast]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-6 text-center">
      <p className="font-medium text-blue-900">Joining study room…</p>
      <p className="mt-2 text-sm text-blue-700/80">Please wait while we add you to the room.</p>
    </div>
  );
};

export default RoomJoinPage;
