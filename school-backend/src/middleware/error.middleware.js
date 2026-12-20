/**
 * Global error handler — catches anything passed to next(err).
 * Must have 4 parameters to be recognised as an error handler by Express.
 */
const IS_PROD = process.env.NODE_ENV === "production";

export const errorMiddleware = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.originalUrl} →`, err.message);

  if (res.headersSent) return next(err);

  // Never let a browser/CDN cache an error (publicCache may have set a Cache-Control earlier)
  res.set("Cache-Control", "no-store");

  // Mongoose duplicate key (e.g. unique email)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "value";
    return res.status(409).json({ success: false, message: `${field} is already registered.` });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join(", ") });
  }

  // Invalid ObjectId etc.
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: `Invalid ${err.path || "value"}.` });
  }

  // Upload errors (multer)
  if (err.name === "MulterError") {
    const msg = err.code === "LIMIT_FILE_SIZE" ? "File is too large (max 5MB)." : err.message;
    return res.status(err.code === "LIMIT_FILE_SIZE" ? 413 : 400).json({ success: false, message: msg });
  }
  if (/Only JPEG, PNG, and WebP/.test(err.message || "")) {
    return res.status(400).json({ success: false, message: err.message });
  }

  // CORS
  if (/^CORS:/.test(err.message || "")) {
    return res.status(403).json({ success: false, message: "Origin not allowed." });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ success: false, message: "Invalid token." });
  }
  if (err.name === "TokenExpiredError") {
    return res.status(401).json({ success: false, message: "Token expired." });
  }

  // Malformed JSON body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON body." });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Request body too large." });
  }

  // Honour status set by the controller: err.status, or res.status(4xx) called before `throw`
  const status =
    err.status || err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);

  res.status(status).json({
    success: false,
    message: status >= 500 && IS_PROD ? "Internal server error" : err.message || "Internal server error",
  });
};
