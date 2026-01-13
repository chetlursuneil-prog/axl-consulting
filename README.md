# AXL Consulting — Fullstack Playground

This workspace contains a small fullstack scaffold so you can play with the site, admin UI, and server API.

Structure:
- `client/` — public website (fetches content from `/api/content`)
- `admin/` — simple admin UI to edit site content (sends POST to `/api/content` with `x-admin-token`)
- `server/` — Express server that serves client/admin and exposes the API
- `data/content.json` — site content used by the client

Quick start (requires Node.js >= 14):

```powershell
cd "C:\Users\SUNEILCHETLUR\Documents\AXL Consulting\axl-consulting-webi"
npm install
# development with auto-reload
npm run dev
# or start production-style server
npm start
```

The server listens on port 8000 by default. The admin token is `devtoken` unless you set `ADMIN_TOKEN` in the environment.

Open in browser:
- Client: http://localhost:8000/
- Admin: http://localhost:8000/admin/

Deploy notes:
- You can deploy `server` to Heroku/Render/Vercel (Node), and the server will serve static client/admin and the API.
- Set `ADMIN_TOKEN` environment variable on your host for production.

Versioning:
- This repo already has an initial git commit. Use `git add` / `git commit` as you make changes.

If you want, I can:
- Push this repository to GitHub and create a remote for you.
- Add a simple CI/CD config to deploy to Render/Heroku automatically on push.

Production checklist / next steps

- Install production dependencies locally: `npm install` (or `npm ci` in CI).
- Set environment variables (at minimum set `ADMIN_TOKEN` to a strong secret). See `.env.example`.
- Test locally: `npm start` and verify `http://localhost:8000` and `http://localhost:8000/admin`.
- Container: build with `docker build -t axl-consulting .` and run with `docker run -p 8000:8000 --env ADMIN_TOKEN=yourtoken axl-consulting`.
- Deploy: push to GitHub and connect to Render/Heroku. Use `npm start` as the start command and set `ADMIN_TOKEN` in the host's environment.
- Security: rotate `ADMIN_TOKEN`, enable HTTPS (handled by host), and set a stronger production-ready admin token.

Files added for production:
- `.env.example` — environment variable example
- `Dockerfile` — container image
- `Procfile` — Heroku/Render compatible process declaration

If you want I can push this repo to GitHub and create a Render/Heroku deployment pipeline for you.