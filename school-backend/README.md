# Kid's Joyland Smart English School — Backend API

Node.js (ES modules) + Express 4 + MongoDB (Mongoose) REST API. Cloudinary for images, Nodemailer for password-reset email.

## Quick start

```bash
npm install
cp .env.example .env     # fill in every value
npm run seed             # creates the first admin from SEED_ADMIN_* in .env
npm run dev              # http://localhost:5000
```

The server refuses to start if a required variable is missing (see `src/config/env.js`).

## Environment variables

See `.env.example`. Important ones in production:

| Variable | Why it matters |
|---|---|
| `CLIENT_URL` | Comma-separated allowed frontend origins. Used for CORS **and** the CSRF origin check on POST/PUT/PATCH/DELETE |
| `TRUST_PROXY` | Set to `1` behind Render/Railway/Vercel/Nginx so rate limiting sees real visitor IPs |
| `JWT_SECRET` | Use 32+ random characters |
| `NODE_ENV` | `production` enables secure, cross-site cookies and hides 500 error details |

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Run the server |
| `npm run dev` | Run with nodemon |
| `npm run seed` | Create/update the admin user from `SEED_ADMIN_*` |
| `npm run fix-indexes` | One-time: drop the stale `students.phone_1` index if it exists |

## Roles and access

- **admin** — everything under `/api/admin`, plus content management (banners, gallery, about, testimonials, notices, timetable).
- **teacher** — own classes, students and timetable (published only), notices.
- **student** — own profile and attendance only (`/api/student`). There is no student UI yet.
- **public** — read-only banners/gallery/testimonials/about/notices, plus the contact and admission forms (rate limited).

## API overview

| Mount | Purpose |
|---|---|
| `/api/auth` | login, logout, me, change password, forgot/verify-OTP/reset password |
| `/api/admin` | dashboard, students, teachers, classes, subjects, admissions, messages, attendance |
| `/api/admin/passout`, `/api/admin/results` | passed-out students, report cards |
| `/api/teacher`, `/api/student` | role-scoped views |
| `/api/timetable`, `/api/notices` | timetable and notices |
| `/api/banners`, `/api/gallery`, `/api/about`, `/api/testimonials` | website content (public `GET`, admin writes) |
| `/api/admission`, `/api/messages` | public admission and contact forms |
| `/api/health` | health check |

## Security notes

- JWT in an httpOnly cookie (also returned in the body for API clients); the account is re-checked on every request.
- Rate limits on login, contact, admission and the API overall; OTP locks after 5 wrong tries.
- Input is sanitised against Mongo operator injection; search boxes are regex-escaped; request bodies are capped at 100 KB; uploads are limited to images.
- Dates for attendance use India Standard Time (UTC+5:30).
