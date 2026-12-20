import { verifyToken } from "../utils/token.js";
import { sendError } from "../utils/response.js";
import User from "../models/User.model.js";

/**
 * protect — verifies JWT from cookie OR Authorization header, then confirms
 * the account still exists and is active (so deactivated / deleted users lose
 * access immediately instead of at token expiry).
 * Attaches { id, role } to req.user.
 */
export const protect = async (req, res, next) => {
  const header = req.headers.authorization;
  const token =
    req.cookies?.token ||
    (header?.startsWith("Bearer ") ? header.slice(7) : null);

  if (!token) return sendError(res, "Not authenticated. Please log in.", 401);

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    return sendError(res, "Session expired. Please log in again.", 401);
  }

  try {
    const user = await User.findById(decoded.id).select("role isActive").lean();
    if (!user || !user.isActive)
      return sendError(res, "Account is inactive or no longer exists.", 401);

    // Use the role stored in DB (not the one baked into the token)
    req.user = { id: String(user._id), role: user.role };
    next();
  } catch (err) {
    next(err);
  }
};
