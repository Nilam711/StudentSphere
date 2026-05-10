import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);

  const loadRooms = async () => {
    const { data } = await api.get("/rooms");
    setRooms(data);
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const joinRoom = async (id) => {
    await api.post(`/rooms/join/${id}`);
    loadRooms();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Study Rooms</h2>
      <Link to="/rooms/create" className="inline-block rounded-lg bg-blue-600 px-4 py-2">Create Room</Link>
      <div className="grid gap-4 md:grid-cols-2">
        {rooms.map((room) => (
          <div key={room._id} className="glass-card p-4">
            <h3 className="text-lg font-semibold">{room.roomName}</h3>
            <p className="text-sm text-blue-300">{room.topic}</p>
            <p className="mt-2 text-sm text-slate-300">{room.description}</p>
            <p className="mt-2 text-xs text-slate-400">Participants: {room.participants.length}</p>
            <button className="mt-3 rounded-lg bg-blue-600 px-3 py-2 text-sm" onClick={() => joinRoom(room._id)}>
              Join room
            </button>
            <Link className="ml-2 inline-block rounded-lg bg-slate-800 px-3 py-2 text-sm" to={`/rooms/${room._id}`}>
              View details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomsPage;
