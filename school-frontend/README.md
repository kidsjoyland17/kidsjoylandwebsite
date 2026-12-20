# Kid's Joyland Smart English School — Frontend

React 19 + Vite + Tailwind CSS 3 website and admin/teacher dashboards.

- **Public site:** home page with About, Gallery, Testimonials, Contact and the online admission form.
- **Admin panel** (`/admin/*`) and **Teacher panel** (`/teacher/*`): students, teachers, classes, attendance, timetable, results, notices, gallery, testimonials, about cards, admissions and messages.

## Quick start

```bash
npm install
cp .env.example .env      # then set VITE_BASE_URL
npm run dev               # http://localhost:5173
```

| Variable | Example | Notes |
|---|---|---|
| `VITE_BASE_URL` | `http://localhost:5000/api` | Backend API base URL, must end with `/api` |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build **plus** prerender of the home page (for SEO / AI crawlers) |
| `npm run build:plain` | Production build without the prerender step |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run lint` | Run ESLint |

## SEO / AEO

- `index.html` holds the title, description, canonical URL, Open Graph / Twitter tags and JSON-LD (School + LocalBusiness). Live domain: `https://www.kidsjoyland.in`.
- `public/robots.txt`, `public/sitemap.xml` and `public/llms.txt` are served as-is.
- `scripts/prerender.mjs` runs after `vite build`. It opens the built site in headless Chrome and saves the rendered home page into `dist/index.html` so crawlers that do not run JavaScript still see the content. React starts normally in the browser.
  - It needs the live API reachable at build time (`VITE_BASE_URL`).
  - If no Chrome/Chromium is available it prints a warning and keeps the normal build — it never fails the deploy.
  - Set `CHROME_PATH` to point at a local Chrome, or `PRERENDER=0` to skip it.
  - The saved HTML refreshes on each deploy; visitors always get live data in the browser.
- `vercel.json` adds `X-Robots-Tag: noindex` for the login, admin and teacher routes.

## Deploying (Vercel)

1. Set `VITE_BASE_URL` to your live API (e.g. `https://api.example.com/api`).
2. Build command: `npm run build`. Output directory: `dist`.
3. On the **backend**, set `CLIENT_URL` to this site's exact origin so CORS and the CSRF origin check allow it.

## Project structure

```
src/
  components/   public site sections (Hero, About, Gallery, Testimonials, Contact, Admission…)
  components/admin|teacher|layout|shared/   dashboard building blocks
  pages/        public, auth, admin and teacher pages
  context/      AuthContext
  hooks/        data hooks (students, teachers)
  lib/          api (axios) and helpers
  constants/    routes and class lists
```
