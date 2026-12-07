# Operational Discipline Diagnostic

A QIP planning tool that turns the four enterprise OpEx mechanisms into a 16-practice assessment and a 30/60/90-day execution roadmap.

## Run and test

No dependencies or build step. Use Node 18+ for tests and Python 3 for the preview:

```
npm test
npm start
```

Open http://localhost:8080. Netlify publishes `public/`, with no build command. Connect this repository's `main` branch to the qualityinpractice team.

## Features

- Four mechanisms: operating infrastructure, governance, scalable capability, digital execution.
- Explicit 0–4 maturity ratings and a dedicated 0–5 digital scale and evidence notes; unanswered ratings never count as zero.
- Enterprise-deployed target (level 3), transparent equally weighted scoring, gap-prioritized actions.
- Editable owners and first review dates; 30/60/90-day implementation sequence.
- Browser-local persistence, JSON backup/restore, CSV action plan and print/PDF.
- Responsive, keyboard-accessible controls and safe text rendering.

## Identity and database follow-up

The application currently runs without authentication or a server database. Assessments are stored only in localStorage on the current browser origin; they are not synced, backed up remotely, or associated with a user. Storage can be unavailable in embedded/private browsing contexts; JSON download remains available.

Enabling Netlify Identity or provisioning a database alone will not add login or cloud persistence. A future integration must add an authenticated UI and server endpoints, verify tokens server-side, authorize each assessment against its owner, and implement explicit save/load and migration from local backups. Never put a database connection string or admin key into `public/`.

## Squarespace

Add a link on the Tools page titled **Operational Discipline Diagnostic**, pointing to the published Netlify URL. `squarespace-embed.html` is an optional iframe template after replacing its URL placeholder. The Netlify frame-ancestors policy allows the QIP Squarespace site and qualityinpractice.solutions domains.

## Scoring limitations

This is an illustrative planning framework, not a validated diagnostic or causal model. Each practice has equal weight; each mechanism has four practices. Mechanism scores are average ratings divided by the scale maximum (4 for the first three mechanisms, 5 for digital), multiplied by 100. The overall score equally weights the four unrounded mechanism scores. Previous digital ratings are cleared on load so users can reassess against the new scale. Gaps rank by target minus current rating (floored at zero), then framework order. Roadmap phases are suggested work, not performance forecasts. The research figures supplied in the brief are contextual only and do not enter calculations.

## Netlify Identity forms

The app bundles the official @netlify/identity SDK. Invitations open a password setup form; recovery links open a new password form. Sign in includes Forgot password and sign out. The SDK verifies email tokens and handles sessions; passwords and invite tokens are never stored by app code. Identity operates only on the Netlify origin. GitHub Pages and localhost link to that app. Admin status is read from Identity roles; it does not itself introduce privileged features or cloud storage.

Run `npm ci` and `npm run build` after changes to src/auth.js. Netlify builds automatically; commit generated public/auth.js and docs/ for GitHub Pages. Passwords must be entered by the account owner.
