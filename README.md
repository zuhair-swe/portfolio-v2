# Zuhair Hussain — Portfolio (Full-Stack)

A professional personal portfolio for **Zuhair Hussain, MERN Stack Developer** — React
frontend + Express/Node.js backend + MongoDB.

Design notes: inspired by the best developer portfolios (Brittany Chiang's calm
dark-navy + teal minimalism, numbered sections and mono labels; the 2026 editorial
"one accent only" trend; project rows with real links and tech tags). Dark navy
`#0a192f` base, teal `#64ffda` accent, Inter + JetBrains Mono typography, generous
spacing, scroll-reveal animations, responsive on mobile.

## Structure

- `frontend/` — Vite + React. All visible content lives in `src/data.js` (edit
  that one file to change text, skills, projects, links). No backend is required
  to view the site: projects/skills fall back to the static data if the API is
  unreachable.
- `server/` — Express API: contact form messages stored in MongoDB, projects &
  skills served from the database (seeded from the same data), JWT admin login,
  resume download endpoint, admin dashboard API, and an auto-reply email to
  every visitor who submits the contact form (Nodemailer + Gmail, optional).

## Run locally

```bash
# backend
cd server && npm install && cp .env.example .env   # fill MONGO_URI etc.
npm run dev        # nodemon on port 5000

# frontend (new terminal)
cd frontend && npm install
npm run dev        # http://localhost:5173
```

## Deploy (free tier)

- **Backend → Render:** New Web Service, repo root `server`, build `npm install`,
  start `npm start`, Free plan. Set env vars `MONGO_URI`, `JWT_SECRET`,
  `ADMIN_EMAIL`, `ADMIN_PASSWORD`. Needs a card for verification (Render asks
  even for the free tier).
- **Frontend → Vercel:** import the repo, root directory `frontend`, framework
  Vite, build `npm run build`, output `dist`. Set env var
  `VITE_API_URL=<your Render backend URL>`. No other env vars needed.
- **Database → MongoDB Atlas** free cluster (M0). Allow network access
  `0.0.0.0/0` for the Render backend, create a database user, paste its
  connection string as `MONGO_URI`.

## Admin dashboard

Visit `https://<your-site>/#/admin` (or `http://localhost:5173/#/admin`
locally). Log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from the backend
`.env` — the login calls `POST /api/auth/login` and stores the JWT in
localStorage. The dashboard shows message/project/skill counts, the list of
contact messages (newest first, mark-as-read and delete), and the projects
and skills stored in MongoDB (delete from there; add/edit via the API or by
editing `frontend/src/data.js` and re-seeding). Without a valid token it
redirects to the login page. A discreet "Admin" link sits in the footer.

## Auto-reply email to visitors

When someone submits the contact form, the backend saves the message in
MongoDB (visible in the dashboard) and also sends the visitor a polite
confirmation email: "Thanks for reaching out — I have received your message
and will get back to you as soon as possible", with links to GitHub and
LinkedIn. This is **not** a notification to Zuhair — messages already land
in the dashboard.

To enable it, set in the backend `.env`:

```bash
EMAIL_USER=zuhairswe@gmail.com   # Gmail address the reply is sent from
EMAIL_PASS=xxxx xxxx xxxx xxxx   # Gmail app password (see below)
EMAIL_FROM=zuhairswe@gmail.com   # optional, defaults to EMAIL_USER
```

Get the app password at Google Account → Security → turn ON 2-Step
Verification → App passwords → create one for "Mail" → paste the
16-character code (spaces don't matter). Your normal Gmail password will
NOT work here. If these vars are not set, the form still works — the
backend logs a warning and skips the email.

The contact form is validated on both sides (name ≥ 2 chars, valid email,
message ≥ 10 chars, whitespace-only rejected) and the backend allows max
5 messages per IP per 10 minutes.

## Visitor analytics

Simple, privacy-friendly visit counts — no cookies, no IP addresses, no
personal data. The site sends one `POST /api/visits` when it opens
(`page: "home"`) and one when a visitor clicks a project card
(`page: "project"`). The backend keeps one record per page per day and
adds 1 to it. See the numbers in the admin dashboard under the
"Visitors" tab (`GET /api/visits`, admin only).

## Notes

- The resume is served as a static file from `frontend/public/` — the reliable
  option on free hosting (Render's free disk is ephemeral, so uploaded files
  would be lost on restart). `server/uploads/` is gitignored.
- Admin login: `POST /api/auth/login` with `ADMIN_EMAIL` / `ADMIN_PASSWORD`
  from `.env`; returns a JWT (1 day). Use it at `/#/admin` or to manage
  projects/skills via the admin API (`/api/projects`, `/api/skills`,
  `/api/messages`).
- No secrets are committed. Copy `server/.env.example` to `server/.env` and
  fill in your own values.
