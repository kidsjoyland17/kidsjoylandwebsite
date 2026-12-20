import express from "express";
import Message from "../models/Message.model.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { str } from "../utils/helpers.js";

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Contact form — public (no auth needed)
router.post("/", async (req, res, next) => {
  try {
    const name    = str(req.body.name);
    const email   = str(req.body.email).toLowerCase();
    const phone   = str(req.body.phone);
    const grade   = str(req.body.grade);
    const subject = str(req.body.subject);
    const message = str(req.body.message);

    if (!name || !email) return sendError(res, "Name and email required", 400);
    if (!EMAIL_RE.test(email)) return sendError(res, "Enter a valid email address", 400);
    if (phone && !/^\d{10}$/.test(phone)) return sendError(res, "Phone must be 10 digits", 400);
    if (name.length > 100 || email.length > 150 || grade.length > 60 || subject.length > 150 || message.length > 2000)
      return sendError(res, "One of the fields is too long", 400);

    const msg = await Message.create({ name, email, phone, grade, message, subject });
    sendSuccess(res, { _id: msg._id }, "Message sent successfully", 201);
  } catch (err) {
    next(err);
  }
});

export default router;
