const Room = require("../models/Room");

const { isDbConnected } = require("../utils/dbState");

const {

  createDemoRoom,

  listDemoRooms,

  getDemoRoomById,

  joinDemoRoom,

  leaveDemoRoom

} = require("../utils/devStore");



const getRooms = async (req, res) => {

  if (!isDbConnected()) {

    return res.status(200).json(listDemoRooms());

  }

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



  if (!isDbConnected()) {

    const room = createDemoRoom({

      roomName,

      topic,

      description,

      creator: req.user

    });

    return res.status(201).json(room);

  }



  const room = await Room.create({

    roomName,

    topic,

    description,

    createdBy: req.user._id,

    participants: [req.user._id]

  });

  const populated = await Room.findById(room._id)

    .populate("createdBy", "name email")

    .populate("participants", "name email");



  return res.status(201).json(populated);

};



const joinRoom = async (req, res) => {

  if (!isDbConnected()) {

    const room = joinDemoRoom(req.params.id, req.user);

    if (!room) {

      return res.status(404).json({ message: "Room not found" });

    }

    return res.status(200).json({ message: "Joined room", room });

  }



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



  const populated = await Room.findById(room._id)

    .populate("createdBy", "name email")

    .populate("participants", "name email");



  return res.status(200).json({ message: "Joined room", room: populated });

};



const leaveRoom = async (req, res) => {

  if (!isDbConnected()) {

    const room = leaveDemoRoom(req.params.id, req.user._id);

    if (!room) {

      return res.status(404).json({ message: "Room not found" });

    }

    return res.status(200).json({ message: "Left room", room });

  }



  const room = await Room.findById(req.params.id);

  if (!room) {

    return res.status(404).json({ message: "Room not found" });

  }



  room.participants = room.participants.filter(

    (participantId) => participantId.toString() !== req.user._id.toString()

  );

  await room.save();



  const populated = await Room.findById(room._id)

    .populate("createdBy", "name email")

    .populate("participants", "name email");



  return res.status(200).json({ message: "Left room", room: populated });

};



const getRoomById = async (req, res) => {

  if (!isDbConnected()) {

    const room = getDemoRoomById(req.params.id);

    if (!room) {

      return res.status(404).json({ message: "Room not found" });

    }

    return res.status(200).json(room);

  }



  const room = await Room.findById(req.params.id)

    .populate("createdBy", "name email")

    .populate("participants", "name email");



  if (!room) {

    return res.status(404).json({ message: "Room not found" });

  }



  return res.status(200).json(room);

};



module.exports = { getRooms, createRoom, joinRoom, leaveRoom, getRoomById };


