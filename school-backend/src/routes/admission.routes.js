import express from "express";
import multer from "multer";
import Admission from "../models/Admission.model.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { str } from "../utils/helpers.js";

const router = express.Router();

// The public form sends multipart/form-data but NO files are accepted:
// upload.none() parses text fields and rejects any file part (no memory DoS).
const upload = multer({ limits: { fields: 20, fieldSize: 2000 } }).none();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GENDERS = ["Male", "Female", "Other"];

const parseForm = (req, res, next) =>
  upload(req, res, (err) => {
    if (err) return sendError(res, "Invalid form submission.", 400);
    next();
  });

// POST /api/admission
router.post("/", parseForm, async (req, res, next) => {
  try {
    const data = {
      childName:     str(req.body.childName),
      applyingFor:   str(req.body.applyingFor),
      childDob:      str(req.body.childDob),
      childGender:   str(req.body.childGender),
      parentPhone:   str(req.body.parentPhone),
      parentEmail:   str(req.body.parentEmail).toLowerCase(),
      address:       str(req.body.address),
      year:          str(req.body.year),
      admissionType: str(req.body.admissionType),
      fatherName:    str(req.body.fatherName),
      motherName:    str(req.body.motherName),
    };

    const labels = {
      childName: "Child Name", applyingFor: "Class Applying For", childDob: "Date of Birth",
      childGender: "Gender", parentPhone: "Phone Number", parentEmail: "Email",
      address: "Address", year: "Academic Year", admissionType: "Admission Type",
      fatherName: "Father's Name", motherName: "Mother's Name",
    };
    const missing = Object.keys(labels).filter((k) => !data[k]).map((k) => labels[k]);
    if (missing.length > 0)
      return sendError(res, `Please fill required fields: ${missing.join(", ")}`, 400);

    if (!/^\d{10}$/.test(data.parentPhone))
      return sendError(res, "Phone number must be exactly 10 digits.", 400);
    if (!EMAIL_RE.test(data.parentEmail))
      return sendError(res, "Enter a valid email address.", 400);
    if (!GENDERS.includes(data.childGender))
      return sendError(res, "Invalid gender.", 400);

    const dob = new Date(data.childDob);
    if (Number.isNaN(dob.getTime()) || dob > new Date())
      return sendError(res, "Enter a valid date of birth.", 400);

    for (const [k, v] of Object.entries(data)) {
      if (v.length > (k === "address" ? 500 : 120))
        return sendError(res, `${labels[k]} is too long.`, 400);
    }

    const exists = await Admission.findOne({
      parentEmail: data.parentEmail,
      applyingFor: data.applyingFor,
    }).select("_id").lean();
    if (exists)
      return sendError(res, "An application for this class already exists with this email.", 409);

    const doc = await Admission.create(data);

    // Echo only what the form needs (not the full stored record)
    sendSuccess(res, { _id: doc._id, childName: doc.childName, status: doc.status }, "Application submitted successfully.", 201);
  } catch (err) {
    if (err.name === "ValidationError") {
      const msg = Object.values(err.errors).map((e) => e.message).join(", ");
      return sendError(res, msg, 400);
    }
    next(err);
  }
});

export default router;
