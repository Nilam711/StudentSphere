const express = require("express");
const { uploadNote, getNotes } = require("../controllers/noteController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const router = express.Router();

router.post("/upload", protect, upload.single("file"), uploadNote);
router.get("/", protect, getNotes);

module.exports = router;
