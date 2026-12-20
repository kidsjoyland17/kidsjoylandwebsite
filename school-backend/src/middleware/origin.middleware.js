/**
 * CSRF mitigation for cookie auth (SameSite=None in production).
 * State-changing requests that carry an Origin header must come from an
 * allowed origin. Requests with no Origin (curl, mobile apps) pass through.
 */
export const requireAllowedOrigin = (allowedOrigins) => (req, res, next) => {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  const origin = req.headers.origin;
  if (!origin || allowedOrigins.includes(origin)) return next();
  return res.status(403).json({ success: false, message: "Request origin not allowed." });
};
