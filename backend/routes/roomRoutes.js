const express = require("express");
const {
  getRooms,
  createRoom,
  joinRoom,
  leaveRoom,
  getRoomById
} = require("../controllers/roomController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getRooms);
router.post("/create", protect, createRoom);
router.post("/join/:id", protect, joinRoom);
router.post("/leave/:id", protect, leaveRoom);
router.get("/:id", protect, getRoomById);

module.exports = router;
