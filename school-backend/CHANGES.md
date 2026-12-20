# Backend changes

## Security
- `protect` re-checks the account on every request: deactivated or deleted users lose access immediately.
- Student portal kept and secured: a student can only read their own profile/attendance; look-ups of other students are staff-only (the old `isAdmin || isTeacher` check was really just `isAdmin`).
- Teachers: no assigned classes = no students (was: whole school); `?class=` limited to assigned classes; teachers see only their own, published timetables.
- Login / forgot / verify-OTP / reset: inputs coerced to strings; Mongo `$operator` keys stripped from all request input; OTP uses `crypto.randomInt`; OTP locks after 5 wrong tries; login timing no longer reveals whether an email exists.
- CSRF guard: state-changing requests must come from an allowed origin (`CLIENT_URL`).
- `trust proxy` support (`TRUST_PROXY`) so rate limits see real visitor IPs; login limit is a real 10 / 15 min; added admission limiter.
- Request bodies capped at 100 KB; public admission form accepts no file uploads; admission and contact input validated and length-capped.
- Search inputs regex-escaped; mass-assignment blocked on student create/update; error details hidden in production.
- `seed.js` no longer contains credentials (reads `SEED_ADMIN_*` from `.env`) — **rotate the old admin password**.

## Bugs
- Global error handler honours `res.status(4xx)` + `throw` (was always 500); Multer, CastError, CORS and JSON errors return proper 4xx.
- Timetable validation errors return 400; slots/time/day validation added.
- Attendance and "today" use India time (IST) instead of server time; attendance status/ids validated.
- Deleting a student removes their attendance, results and login; deleting a teacher clears timetable slots; failed teacher creation rolls back the login.
- Cloudinary: no orphan images when a save fails; old image deleted only after a successful save; gallery category validated.
- `fixIndexes.js` works (was CommonJS in an ES-module project); `cloudinary` declared in package.json; stray `crypto` package removed.

## Performance
- `compression` middleware; 60-second public caching on banners, gallery, testimonials, about, public notices (errors are never cached); `.lean()` on public reads; extra DB indexes; caps on list sizes; graceful shutdown.

## Removed (approved)
- `admission.controller.js` (dead), `assignClassToTeacher` alias, `CLASS_LABELS` / `labelToValue` / `valueToLabel`.

## Added
- `.env.example`, a real `README.md`, `utils/helpers.js`, sanitize/origin/cache middleware.

## Deploy checklist
1. Rotate the admin password; set `SEED_ADMIN_*` and run `npm run seed` if needed.
2. Set `CLIENT_URL` (exact frontend origin, comma-separated for several), `TRUST_PROXY=1`, a 32+ character `JWT_SECRET`.
3. `npm install` (new dependency: `compression`).
