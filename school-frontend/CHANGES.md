# Frontend changes (UI unchanged)

## Bugs fixed
- Admin Gallery / Banners / About / Testimonials toasts never appeared (no `Toaster` mounted) — now mounted in the admin layout.
- Admin Students page crashed on pagination (`React.Fragment` without importing React).
- Attendance default date used UTC (showed yesterday in India before 5:30 AM) — now local date.
- Admission modal: clicking the backdrop no longer wipes a half-filled form; Esc closes it; page scroll locks; `role="dialog"`.
- Admission success: shows the real application reference from the server (was a fake `Date.now()` number) and no longer promises an email that is never sent.
- About text named the wrong school ("Orchids International School / The Orchids Way") — now Kid's Joyland Smart English School.
- Contact form: `alert()` replaced by a toast; labels linked to inputs.
- Footer links to non-existent sections now point to real ones.
- `jsonconfig.json` renamed to `jsconfig.json`.

## SEO / AEO (additive only)
- `index.html`: title, description, canonical (`https://www.kidsjoyland.in/`), Open Graph, Twitter card, JSON-LD (School + LocalBusiness + WebSite).
- `public/`: `robots.txt` (search + AI crawlers allowed, private areas blocked), `sitemap.xml`, `llms.txt`, `og-image.png`, `logo.png`.
- `vercel.json`: `noindex` on login/admin/teacher; cache and security headers.
- `scripts/prerender.mjs` + `npm run build`: saves the rendered home page into `dist/index.html` so non-JS crawlers see content. Skips safely if no Chrome is available. Needs the live API reachable at build time.

## Performance
- Google Font loaded once from `index.html` (was `@import`-ed 8 times from JS).
- Admission form is lazy-loaded (main JS 74.2 KB -> 66.6 KB gzip).
- `react-hot-toast` only loads in the admin; passive scroll listener; `100dvh` loader.

## Removed (approved)
- `src/styles/admin.css`, `TEACHER_NAV`, `SKILL_MAX`, `markInputCls`, default README, unused `GREEN` constant, `App.css`.

## Tested
- Build passes, 0 real lint errors.
- No horizontal overflow on 21 pages (public, admin, teacher) at 320, 360, 768, 1024, 1366 px (Chromium, mock data).

## Still needs the client's input
- About copy still says "Since 2002", "500+ students", "24+ years", "20+ faculty", "5+ awards" — confirm they are true.
- Footer "Programs" (Play Group, Day Care, Activity Classes) and the admission success text hours ("Mon-Sat 9-4") differ from the rest of the site (Nursery to Class 10, Mon-Sat 8-7).
- Admin "Banners" has no effect on the public site (Hero is static).
- Public notice ticker shows class-specific notices to everyone.
