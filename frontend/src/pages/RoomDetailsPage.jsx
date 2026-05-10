import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

const RoomDetailsPage = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);

  useEffect(() => {
    const loadRoom = async () => {
      const { data } = await api.get(`/rooms/${id}`);
      setRoom(data);
    };
    loadRoom();
  }, [id]);

  const leaveRoom = async () => {
    await api.post(`/rooms/leave/${id}`);
    const { data } = await api.get(`/rooms/${id}`);
    setRoom(data);
  };

  if (!room) return <div>Loading room...</div>;

  return (
    <div className="space-y-4">
      <div className="glass-card p-5">
        <h2 className="text-2xl font-bold">{room.roomName}</h2>
        <p className="text-blue-300">{room.topic}</p>
        <p className="mt-3 text-slate-300">{room.description}</p>
        <h3 className="mt-4 font-semibold">Participants</h3>
        <ul className="mt-2 space-y-1 text-sm text-slate-300">
          {room.participants.map((participant) => (
            <li key={participant._id}>{participant.name}</li>
          ))}
        </ul>
        <button className="mt-4 rounded-lg bg-slate-800 px-3 py-2 hover:bg-slate-700" onClick={leaveRoom}>
          Leave Room
        </button>
      </div>
    </div>
  );
};

export default RoomDetailsPage;
