/** Escape user input before using it inside a RegExp (prevents regex injection / ReDoS). */
export const escapeRegex = (str = "") =>
  String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Coerce anything to a trimmed string ("" if not a string/number) — blocks NoSQL operator objects. */
export const str = (v) =>
  typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "";

/** Pick only whitelisted keys from an object (blocks mass assignment). */
export const pick = (obj = {}, keys = []) =>
  keys.reduce((acc, k) => {
    if (obj[k] !== undefined) acc[k] = obj[k];
    return acc;
  }, {});

/** Safe positive integer parse with min/max clamp. */
export const toInt = (v, def, min = 1, max = 1000) => {
  const n = parseInt(v, 10);
  if (Number.isNaN(n)) return def;
  return Math.min(max, Math.max(min, n));
};

/** Error carrying an HTTP status for the global error handler. */
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ── Date helpers: school runs on Indian Standard Time (UTC+5:30, no DST) ─────
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Returns { start, end } (end exclusive) for the IST calendar day of `input`.
 * `input` may be "YYYY-MM-DD", an ISO string, a Date, or omitted (= today in IST).
 * Independent of the server's own timezone (servers usually run in UTC).
 */
export const istDayRange = (input) => {
  let ymd;
  if (typeof input === "string" && /^\d{4}-\d{2}-\d{2}/.test(input)) {
    ymd = input.slice(0, 10);
  } else {
    const d = input ? new Date(input) : new Date();
    if (Number.isNaN(d.getTime())) return null;
    ymd = new Date(d.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
  }
  const start = new Date(Date.parse(`${ymd}T00:00:00.000Z`) - IST_OFFSET_MS);
  if (Number.isNaN(start.getTime())) return null;
  return { start, end: new Date(start.getTime() + DAY_MS) };
};

/** Start of the IST month containing "now". */
export const istMonthStart = () => {
  const ist = new Date(Date.now() + IST_OFFSET_MS);
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), 1) - IST_OFFSET_MS);
};
