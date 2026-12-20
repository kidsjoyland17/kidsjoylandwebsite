import mongoose from "mongoose";
import Student from "../models/Student.model.js";
import Attendance from "../models/Attendance.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

// ── GET /api/student/profile  |  /api/student/profile/:id (staff) ──
export const getProfile = async (req, res, next) => {
  try {
    let student;

    if (req.params.id) {
      if (!mongoose.isValidObjectId(req.params.id))
        return sendError(res, "Invalid student id.", 400);
      student = await Student.findById(req.params.id);
    } else {
      student = await Student.findOne({ user: req.user.id });
    }

    if (!student) return sendError(res, "Student not found.", 404);
    sendSuccess(res, student);
  } catch (err) {
    next(err);
  }
};

// ── GET /api/student/attendance[/:studentId] ──
export const getMyAttendance = async (req, res, next) => {
  try {
    let studentId;

    if (req.user.role === "student") {
      // A student can ONLY ever see their own attendance — ignore any id in the URL
      const own = await Student.findOne({ user: req.user.id }).select("_id");
      if (!own) return sendError(res, "Student record not found.", 404);
      studentId = own._id;
    } else {
      studentId = req.params.studentId;
      if (!studentId) return sendError(res, "studentId is required.", 400);
      if (!mongoose.isValidObjectId(studentId))
        return sendError(res, "Invalid student id.", 400);
    }

    const records = await Attendance.find({ student: studentId })
      .sort({ date: -1 })
      .limit(60)
      .lean();

    const total   = records.length;
    const present = records.filter((r) => r.status === "Present").length;
    const absent  = records.filter((r) => r.status === "Absent").length;

    sendSuccess(res, { records, summary: { total, present, absent } });
  } catch (err) {
    next(err);
  }
};
