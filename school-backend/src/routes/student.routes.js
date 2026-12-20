import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { isStudent, isTeacher } from "../middleware/role.middleware.js";
import { getProfile, getMyAttendance } from "../controllers/student.controller.js";

const router = Router();
router.use(protect, isStudent);

// Own profile — logged-in student (staff have no Student record of their own)
router.get("/profile", getProfile);

// Look up ANY student by id — staff only (admin / teacher).
// (previously `isAdmin || isTeacher`, which JS evaluates to just `isAdmin`)
router.get("/profile/:id", isTeacher, getProfile);

// Own attendance (student) — the controller ignores any id when the caller is a student
router.get("/attendance", getMyAttendance);
// Attendance of a specific student — staff only
router.get("/attendance/:studentId", isTeacher, getMyAttendance);

export default router;
