# PAF Reviewer V4 — iPhone PWA + optional full-stack server

Independent practice reviewer, not an official PAF examination. Includes the original uploaded content (2019 Citizen's Charter) and the expanded bilingual V2/V3 question bank. 141 practice questions, 11 lessons, 9 subjects. The lesson text remains in its original mixed language; the question bank, answer choices and explanations have English/Tagalog/both modes.

## iPhone and GitHub Pages (free; no server)

Use the separate `PAFReviewer-V4-iPhone.zip`, or upload **the contents** of the `public/` folder into the root of a public GitHub repository. Do not upload the ZIP itself. Include `index.html`, `manifest.webmanifest`, `sw.js`, and three icon files. In Settings → Pages choose Deploy from a branch → main → / (root) → Save. Once the deployment succeeds, use Visit site in Safari. Share → Add to Home Screen → Add. Open online first to install the offline cache. This is a PWA, not a signed native IPA. No Apple Developer account is needed for this method.

All learning features work locally: dashboard, search, lessons and completion, question bank, category filters, bookmarks, show answers, randomized questions and options, practice feedback, timed mock, saved unfinished exam, result review, progress chart, exam history, local JSON export/import, theme. Data is stored in the browser (subject to storage restrictions and deletion). Cloud login and backup are **not** supported by GitHub Pages.

## Full-stack option (requires separate Node hosting)

The complete ZIP includes `server.js`, `package.json` and `public/`. Node.js 22.13+ is required (built-in SQLite and no npm dependencies). From the project folder:

```sh
npm start
```

Open http://localhost:3000. Register or log in from Profile. Upload backup and Restore backup are explicit actions that replace the destination copy. This is a personal progress backup, not a tamper-proof exam scoring service. No exam question or personal data is automatically sent to the server by local study mode.

For public deployment, use a Node host with HTTPS and persistent storage. Set `NODE_ENV=production`, `APP_ORIGIN=https://your-actual-host`, and `DB_PATH=/your/persistent-volume/reviewer.sqlite`; host must allow the `PORT` environment variable. The host handles TLS termination. Keep the database private; back it up. Passwords use salted scrypt; session cookies are HttpOnly/SameSite=Strict and Secure in production. Login throttling is basic, per IP and in-memory; production public use needs security review, stronger abuse controls, database backups and privacy/account-deletion policies. No automatic password reset or email service. No hosting account or server has been deployed by this package.

## Tests performed

- JavaScript, service worker and server syntax checks passed.
- Local Node API: registration, login, logout, backup write and read passed.
- Mobile-sized Chromium (inline HTML fallback): lesson completion, question bank answer reveal and bookmark filtering, Tagalog quiz, feedback, saved draft resume, scoring, exam history, timer auto-submit, progress and profile views passed.
- Chromium network access to the local server was blocked by the environment. Actual offline cache installation, browser-to-server integration, and Safari/iPhone installation have not been verified on hardware. Test these after deployment.

The 2019 Charter content is retained for study; verify current PAF policies separately. This package is not an official source and does not contain claimed leaked exam questions.
