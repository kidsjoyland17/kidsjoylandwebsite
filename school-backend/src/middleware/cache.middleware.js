/**
 * publicCache(seconds) — lets browsers and CDNs reuse a public GET response briefly.
 * Used ONLY on public website content (banners, gallery, testimonials, about, notices).
 * Admin "/all" endpoints are never cached. After an admin edit, the public site
 * shows the change within `seconds` (default 60).
 */
export const publicCache = (seconds = 60) => (req, res, next) => {
  res.set("Cache-Control", `public, max-age=${seconds}, stale-while-revalidate=${seconds * 5}`);
  next();
};
