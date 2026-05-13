const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri || mongoUri.includes("<username>") || mongoUri.includes("<password>")) {
    console.warn("MONGO_URI is not configured. Starting backend without database connection.");
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.warn("Continuing without database connection for local startup.");
  }
};

module.exports = connectDB;
