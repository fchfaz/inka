# Security model

Inka is an offline-first PWA. There is **no backend, no accounts and no login**:
all decks, cards and review history live in the browser's IndexedDB and are never
sent to a server. Authentication/authorization therefore does not apply; the
relevant risks are content injection (XSS) and loss of local data.

## Controls
- **CSP and hardening headers** in `nginx.conf` (no inline scripts, no framing,
  `nosniff`, `no-referrer`, restricted browser features).
- **Non-root container** (`nginx-unprivileged`, port 8080) with a healthcheck.
- **Imports are untrusted input**: backups and Anki packages are validated before
  being written (`parseBackupBytes`, `validateRecallioBundle`), and restore/import
  run inside a single atomic IndexedDB transaction.
- **Backup reminder** (`src/services/backupReminder.ts`) nudges users to export,
  since clearing browser data deletes everything.

## If accounts or sync are added later
Use a proven provider (OIDC/OAuth2 with PKCE), keep tokens out of `localStorage`
(prefer HttpOnly cookies), enforce authorization on the server for every request,
and tighten the CSP `connect-src` to the API origin.
