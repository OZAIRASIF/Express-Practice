const mongoose = require("mongoose");

async function connectDB() {
  try {
    mongoose.connect("mongodb://127.0.0.1:27017/My_Store", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    })
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error("❌ MongoDB connection error:", err));
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

module.exports = connectDB;
