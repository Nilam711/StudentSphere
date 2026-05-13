const Note = require("../models/Note");
const { isDbConnected } = require("../utils/dbState");
const { addDemoNote, getDemoNotes } = require("../utils/devStore");

const uploadNote = async (req, res) => {
  const { title, subject } = req.body;
  if (!title || !subject || !req.file) {
    return res.status(400).json({ message: "Title, subject and file are required" });
  }

  const fileUrl = `/uploads/${req.file.filename}`;

  if (!isDbConnected()) {
    const note = addDemoNote({
      title,
      subject,
      fileUrl,
      uploadedById: req.user._id,
      uploadedByName: req.user.name
    });
    return res.status(201).json(note);
  }

  const note = await Note.create({
    title,
    subject,
    fileUrl,
    uploadedBy: req.user._id
  });

  return res.status(201).json(note);
};

const getNotes = async (req, res) => {
  if (!isDbConnected()) {
    return res.status(200).json(getDemoNotes(req.query.search || ""));
  }
  const search = req.query.search || "";
  const query = {
    $or: [
      { title: { $regex: search, $options: "i" } },
      { subject: { $regex: search, $options: "i" } }
    ]
  };
  const notes = await Note.find(query)
    .populate("uploadedBy", "name")
    .sort({ createdAt: -1 });

  return res.status(200).json(notes);
};

module.exports = { uploadNote, getNotes };
