const Room = require("../models/Room");

const getRooms = async (req, res) => {
  const rooms = await Room.find()
    .populate("createdBy", "name email")
    .populate("participants", "name email")
    .sort({ createdAt: -1 });

  return res.status(200).json(rooms);
};

const createRoom = async (req, res) => {
  const { roomName, topic, description } = req.body;
  if (!roomName || !topic || !description) {
    return res.status(400).json({ message: "All room fields are required" });
  }

  const room = await Room.create({
    roomName,
    topic,
    description,
    createdBy: req.user._id,
    participants: [req.user._id]
  });

  return res.status(201).json(room);
};

const joinRoom = async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  const alreadyInRoom = room.participants.some(
    (participantId) => participantId.toString() === req.user._id.toString()
  );
  if (!alreadyInRoom) {
    room.participants.push(req.user._id);
    await room.save();
  }

  return res.status(200).json({ message: "Joined room", room });
};

const leaveRoom = async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  room.participants = room.participants.filter(
    (participantId) => participantId.toString() !== req.user._id.toString()
  );
  await room.save();

  return res.status(200).json({ message: "Left room", room });
};

const getRoomById = async (req, res) => {
  const room = await Room.findById(req.params.id)
    .populate("createdBy", "name email")
    .populate("participants", "name email");

  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  return res.status(200).json(room);
};

module.exports = { getRooms, createRoom, joinRoom, leaveRoom, getRoomById };
