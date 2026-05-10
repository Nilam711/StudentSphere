const express = require("express");
const { getProfile, updateProfile } = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const router = express.Router();

router.get("/", protect, getProfile);
router.put("/", protect, upload.single("avatar"), updateProfile);

module.exports = router;
