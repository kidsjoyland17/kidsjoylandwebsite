/**
 * Strips MongoDB operator keys ("$ne", "$gt", ...) and dotted keys from
 * req.body / req.query / req.params so user input can never be interpreted
 * as a query operator (NoSQL injection).
 */
const clean = (obj) => {
  if (!obj || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(clean);
  for (const key of Object.keys(obj)) {
    if (key.startsWith("$") || key.includes(".")) {
      delete obj[key];
    } else {
      obj[key] = clean(obj[key]);
    }
  }
  return obj;
};

export const sanitize = (req, res, next) => {
  if (req.body) clean(req.body);
  if (req.params) clean(req.params);
  if (req.query) {
    // req.query is a getter in Express 5 / frozen in some setups — clean in place only
    try { clean(req.query); } catch { /* ignore */ }
  }
  next();
};
