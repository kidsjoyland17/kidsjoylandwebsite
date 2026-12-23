/**
 * cloudinary.js — fast, safe, deduplicated Cloudinary image optimization
 *
 * - Blocks unsafe URL schemes (only allows https://, relative /, or upgraded http://res.cloudinary.com).
 * - Strips any pre-existing transformation segment before inserting ours
 *   so we never emit duplicate/conflicting transforms.
 * - Forces f_auto (AVIF/WebP when supported, JPEG fallback — essential for .heic uploads)
 *   and q_auto:good for sharp, lightweight delivery without extra LQIP round-trips.
 */

const UPLOAD_MARKER = "/upload/";

function isSafeUrl(url) {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://res.cloudinary.com/") ||
    trimmed.startsWith("/")
  );
}

function splitCloudinary(url) {
  const idx = url.indexOf(UPLOAD_MARKER);
  if (idx === -1) return null;

  const before = url.slice(0, idx + UPLOAD_MARKER.length);
  let tail = url.slice(idx + UPLOAD_MARKER.length);

  const versionMatch = tail.match(/(?:^|\/)(v\d+\/.+)$/);
  if (versionMatch) {
    tail = versionMatch[1];
  } else {
    const firstSlash = tail.indexOf("/");
    if (firstSlash !== -1) {
      const firstSeg = tail.slice(0, firstSlash);
      if (/^(?:[a-z]{1,2}_[^/]+)(?:,[a-z]{1,2}_[^/]+)*$/i.test(firstSeg)) {
        tail = tail.slice(firstSlash + 1);
      }
    }
  }

  return { before, tail };
}

/**
 * Transform a Cloudinary URL to a compressed, auto-format, HTTPS version.
 * Safe non-Cloudinary URLs pass through untouched; unsafe schemes return "".
 */
export function optimizeImage(url, opts = {}) {
  if (!isSafeUrl(url)) return "";

  const normalized = url
    .trim()
    .replace(/^http:\/\/res\.cloudinary\.com\//i, "https://res.cloudinary.com/");

  if (
    !normalized.includes("res.cloudinary.com") ||
    !normalized.includes(UPLOAD_MARKER)
  ) {
    return normalized;
  }

  const parts = splitCloudinary(normalized);
  if (!parts) return normalized;

  const {
    width,
    height,
    crop,
    gravity = "auto",
    quality = "auto:good",
    format = "auto",
  } = opts;

  const transforms = [`f_${format}`, `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (height) transforms.push(`h_${height}`);
  if (width || height) {
    const mode = crop || (width && height ? "fill" : "limit");
    transforms.push(`c_${mode}`);
    if (mode === "fill" && gravity) transforms.push(`g_${gravity}`);
  }

  return `${parts.before}${transforms.join(",")}/${parts.tail}`;
}

/** Build a responsive srcset string across viewport widths. */
export function buildSrcSet(
  url,
  widths = [480, 768, 1024, 1280, 1600],
  aspectRatio
) {
  if (!isSafeUrl(url) || !url.includes("res.cloudinary.com")) return undefined;
  return widths
    .map((w) => {
      const h = aspectRatio ? Math.round(w / aspectRatio) : undefined;
      return `${optimizeImage(url, {
        width: w,
        height: h,
        crop: h ? "fill" : "limit",
        quality: "auto:good",
      })} ${w}w`;
    })
    .join(", ");
}

export default optimizeImage;
