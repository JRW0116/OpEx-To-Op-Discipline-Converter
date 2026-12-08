# Operational Discipline Diagnostic

Production: https://qip-opex-to-disciplined-execution.netlify.app/

Login is required. Netlify Edge Functions protect the assessment and tool scripts;
server functions independently verify Identity on every saved-record request.
The login landing page handles invitations and password-recovery callbacks.

Members see their own entries. The confirmed info@qualityinpractice.solutions
account with the Identity app_metadata admin role can list and open all
Operational Discipline entries. Roles take effect on the next login/token refresh.

Drafts are scoped by account in browser storage. Save assessment creates an
immutable cloud snapshot. Opening an entry replaces the current browser draft
after confirmation; saving again creates a new snapshot owned by the current
user. Legacy unassigned browser drafts can be explicitly imported.

## Shared database

The OpEx Diagnostic project owns the database and migrations. Its dedicated
`discipline-records` function verifies the Operational Discipline token through
that application's Identity service before querying only the Operational
Discipline tables. This application proxies same-origin authenticated requests
to that service; no database credentials are copied to this app or browser.
OpEx accounts, records, URL and existing API remain separate.

`database-service/discipline-records.mjs` is the locally tested source of the
service deployed as `netlify/lib/discipline-records.mjs` in the OpEx repository.
The OpEx function wrapper imports getDatabase from @netlify/database. Publish
service changes to that repository. This app intentionally does not depend on
@netlify/database, avoiding provisioning another database.

Production saves are enabled only on the production hostname. Preview saves
are disabled until an isolated shared backend is explicitly configured.
Identity authentication must be tested on Netlify, not localhost.
GitHub Pages forwards visitors to Netlify for account access.

## Build and tests

`npm run build` bundles the account UI and synchronizes docs assets.
`npm test` checks scoring, data validation, ownership and proxy authorization.
The service also has been integration-tested against local PostgreSQL via
PGlite, including save/load, member isolation and admin access.
