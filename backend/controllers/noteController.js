const Note = require("../models/Note");

const uploadNote = async (req, res) => {
  const { title, subject } = req.body;
  if (!title || !subject || !req.file) {
    return res.status(400).json({ message: "Title, subject and file are required" });
  }

  const fileUrl = `/uploads/${req.file.filename}`;
  const note = await Note.create({
    title,
    subject,
    fileUrl,
    uploadedBy: req.user._id
  });

  return res.status(201).json(note);
};

const getNotes = async (req, res) => {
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
