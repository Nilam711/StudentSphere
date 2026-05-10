const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    bio: { type: String, default: "Focused learner at StudySphere." },
    avatar: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&q=80"
    },
    studyHours: { type: Number, default: 0 },
    streak: { type: Number, default: 1 },
    achievements: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
