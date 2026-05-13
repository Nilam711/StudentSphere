const crypto = require("crypto");

const demoUsers = [];

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio,
  avatar: user.avatar,
  studyHours: user.studyHours,
  streak: user.streak
});

const createDemoUser = ({ name, email, password }) => {
  const user = {
    _id: crypto.randomUUID(),
    name,
    email: email.toLowerCase(),
    password,
    bio: "Focused learner at StudySphere.",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&q=80",
    studyHours: 0,
    streak: 1
  };
  demoUsers.push(user);
  return user;
};

const findDemoUserByEmail = (email) =>
  demoUsers.find((u) => u.email === String(email).toLowerCase());

const findDemoUserById = (id) => demoUsers.find((u) => String(u._id) === String(id));

const demoNotes = [];

const addDemoNote = ({ title, subject, fileUrl, uploadedById, uploadedByName }) => {
  const note = {
    _id: crypto.randomUUID(),
    title,
    subject,
    fileUrl,
    uploadedBy: { _id: uploadedById, name: uploadedByName || "User" },
    createdAt: new Date().toISOString()
  };
  demoNotes.unshift(note);
  return note;
};

const getDemoNotes = (search = "") => {
  const q = String(search).trim().toLowerCase();
  if (!q) return [...demoNotes];
  return demoNotes.filter(
    (n) =>
      n.title.toLowerCase().includes(q) || n.subject.toLowerCase().includes(q)
  );
};

const demoRooms = [];

const toParticipant = (user) => ({
  _id: user._id,
  name: user.name || "Member",
  email: user.email || ""
});

const cloneRoom = (room) => ({
  _id: room._id,
  roomName: room.roomName,
  topic: room.topic,
  description: room.description,
  createdBy: { ...room.createdBy },
  participants: room.participants.map((p) => ({ ...p })),
  createdAt: room.createdAt
});

const createDemoRoom = ({ roomName, topic, description, creator }) => {
  const room = {
    _id: crypto.randomUUID(),
    roomName,
    topic,
    description,
    createdBy: toParticipant(creator),
    participants: [toParticipant(creator)],
    createdAt: new Date().toISOString()
  };
  demoRooms.unshift(room);
  return cloneRoom(room);
};

const listDemoRooms = () => demoRooms.map(cloneRoom);

const findDemoRoom = (id) => demoRooms.find((r) => String(r._id) === String(id));

const getDemoRoomById = (id) => {
  const room = findDemoRoom(id);
  return room ? cloneRoom(room) : null;
};

const joinDemoRoom = (id, user) => {
  const room = findDemoRoom(id);
  if (!room) return null;
  const uid = String(user._id);
  if (!room.participants.some((p) => String(p._id) === uid)) {
    room.participants.push(toParticipant(user));
  }
  return cloneRoom(room);
};

const leaveDemoRoom = (id, userId) => {
  const room = findDemoRoom(id);
  if (!room) return null;
  const uid = String(userId);
  room.participants = room.participants.filter((p) => String(p._id) !== uid);
  return cloneRoom(room);
};

module.exports = {
  sanitizeUser,
  createDemoUser,
  findDemoUserByEmail,
  findDemoUserById,
  addDemoNote,
  getDemoNotes,
  createDemoRoom,
  listDemoRooms,
  getDemoRoomById,
  joinDemoRoom,
  leaveDemoRoom
};
