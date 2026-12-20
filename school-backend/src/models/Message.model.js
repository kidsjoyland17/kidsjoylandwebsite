// src/models/Message.model.js
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true },
  phone:   { type: String, default: "" },
  grade:   { type: String, default: "" },
  subject: { type: String, default: "" },
  message: { type: String, default: "", maxlength: 2000 },
  read:    { type: Boolean, default: false },
}, { timestamps: true });

messageSchema.index({ read: 1, createdAt: -1 });

export default mongoose.model("Message", messageSchema);