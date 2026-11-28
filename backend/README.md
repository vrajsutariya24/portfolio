# Task Manager API

REST API for the Task Management app (Express + MongoDB + JWT). Covers Practicals 4, 5, 7, 9, 10, 11, 12, 13.

![CI](https://github.com/vrajsutariya24/task-manager-api-24aiml067/actions/workflows/ci.yml/badge.svg)

**Live API:** https://YOUR-BACKEND.onrender.com/health  
**Live app:** https://YOUR-FRONTEND.vercel.app

## Endpoints
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /health | no | Health check |
| POST | /api/auth/register | no | Create user (bcrypt) |
| POST | /api/auth/login | no | Returns JWT (1h) |
| GET | /api/auth/me | yes | Current user |
| GET | /tasks | yes | List my tasks (cached) |
| GET | /tasks/:id | yes | One task (cached) |
| POST | /tasks | yes | Create (201) |
| PUT | /tasks/:id | yes | Update |
| DELETE | /tasks/:id | yes | Delete |
| POST | /api/ai/generate-description | yes | AI description + priority (Gemini) |
| GET | /api/activity | yes | Recent async events |
| GET | /api/debug/cache-stats | yes | Cache hits/misses |

## Run locally
```bash
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY
npm install
npm run dev
npm test
```

## Run with Docker (Practical 11)
```bash
echo "JWT_SECRET=some_long_random_string" > .env
docker compose up --build
```
Backend: http://localhost:3000  Frontend: http://localhost:8080

## Deploy
- Database: MongoDB Atlas (free). Network Access -> allow `0.0.0.0/0`.
- Backend: Render Web Service. Build `npm install`, start `npm start`. Env vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL), `GEMINI_API_KEY`.
- Frontend: Vercel with `VITE_API_URL=https://YOUR-BACKEND.onrender.com` and `vercel.json` (SPA rewrite).

## CI (Practical 12)
`.github/workflows/ci.yml` installs dependencies and runs Jest on every push to `main`.
To demo a failure: change an expected status in `tests/api.test.js`, push (red X), revert, push (green tick).

## Docs
`docs/MATURITY.md`, `docs/CACHING.md`, `docs/EVENT_FLOW.md`, `docs/PERFORMANCE.md`

## Security notes
`.env` is git-ignored; JWT secret and AI key are server-side only; passwords are hashed with bcrypt; task data is scoped per user.
