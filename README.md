# Hadith-APP (Vercel + Turso)

This project is the Hadith-APP updated to use Turso (libSQL) with Vercel serverless functions.

## What I changed
- Added `/api/hadiths.js` — serverless API route using @libsql/client (Turso)
- Added `src/lib/apiClient.js` — frontend wrapper to call the API
- Attempted to replace common `localStorage` calls with comments signaling replacement.
  - IMPORTANT: Because I don't know all app internals, please review components where `localStorage` was used and replace those sections with calls to `src/lib/apiClient.js` functions:
    - `fetchHadiths()`, `addHadith()`, `updateHadith()`, `deleteHadith(id)`
- Included `README.md` with basic deployment instructions.

## Environment
Create a `.env.local` for local development containing:
```
TURSO_DATABASE_URL="libsql://your-db-url"
TURSO_AUTH_TOKEN="your-auth-token"
```

Set the same variables in Vercel dashboard.

## Notes
- Database starts EMPTY. On first request to `/api/hadiths`, the table `hadiths` will be auto-created.
- I attempted automated code edits, but please test the app locally and adjust calls to the API client where necessary.

