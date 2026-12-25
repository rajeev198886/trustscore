# TrustScore
Hire for the project, not just the rating. Hackathon prototype with fictional data; not production-ready.

## Run
Node 18+, nothing to install. `npm start` then open http://localhost:3000. `npm test` runs tests.
Opening `public/index.html` directly also works.

## Architecture
`public/score.js` shared scoring and seed data; `public/app.js` UI; `server.js` read-only server (`GET /api/candidates`, `GET /api/matches`).
Visitor changes (brief, shortlist, research notes) live only in that visitor's localStorage. The sign-up demo stores account details in localStorage and its session in sessionStorage; password recovery updates the local demo account without sending email. This is a visual prototype only, not production authentication or a database.

## Deploy
Netlify: connect the repository; `netlify.toml` at the repository root publishes `trustscore/public` and serves the API from `netlify/functions/api.mts`. No build command is needed. Other static hosts: publish `public/` (without the API). Node host: start command `npm start`. Then open the URL in an incognito window: you should see the default brief, an empty shortlist and a read-only admin console.
To change shared research or candidates, edit `app.js` / `score.js` and redeploy.

## Differences from the full specification
Plain JavaScript instead of TypeScript, React, Tailwind and Express. No SQLite. One editable brief (no create, duplicate, delete). Read-only admin (no CRUD, search, audit log or weight editing). Comparison filters limited to supported skill. No toasts or spotlight.

## 90-second script
0:00 "A high rating does not tell you who fits this project." Start the demo.
0:15 Rank by rating, then by match.
0:35 Open the evidence; point out supported, self-reported and not provided.
0:55 Compare two, shortlist one, show the summary.
1:15 Research page: this is a hypothesis; the pilot is proposed, not run.
