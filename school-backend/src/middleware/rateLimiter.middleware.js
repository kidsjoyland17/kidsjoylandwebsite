import rateLimit from "express-rate-limit";

const base = { standardHeaders: true, legacyHeaders: false };

// Login: 10 attempts per 15 minutes per IP
export const loginLimiter = rateLimit({
  ...base,
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Too many login attempts. Please try again after 15 minutes." },
});

// Contact form: 10 submissions per hour per IP
export const contactLimiter = rateLimit({
  ...base,
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Too many messages sent. Please try again after an hour." },
});

// Public admission form: 10 submissions per hour per IP
export const admissionLimiter = rateLimit({
  ...base,
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Too many applications submitted. Please try again later." },
});

// General API: 300 requests per 15 minutes per IP
export const generalLimiter = rateLimit({
  ...base,
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { success: false, message: "Too many requests. Please slow down." },
});
