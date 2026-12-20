// fixIndexes.js — drops the stale students.phone_1 index.  Run: npm run fix-indexes
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

try {
  await mongoose.connect(process.env.MONGO_URI);
  try {
    await mongoose.connection.db.collection("students").dropIndex("phone_1");
    console.log("✅ Dropped stale phone_1 index");
  } catch (e) {
    console.log("ℹ️ Index not found or already dropped:", e.message);
  }
} finally {
  await mongoose.disconnect();
}
