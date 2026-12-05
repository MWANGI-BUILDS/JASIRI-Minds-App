# Deployment

**Live app:** https://jasiri-minds.vercel.app  
**Live API:** https://jasiri-minds-app.onrender.com  
**Deployed from:** `main` at commit `8a8f370` on 5 December 2026. Later commits to `main` are documentation only and do not change the running code.

Architecture: Vercel (React client) → Render (NestJS API) → Supabase (PostgreSQL).

## Database (Supabase)

1. Create a Supabase project and set a database password using letters and numbers only, so nothing needs URL-encoding.
2. Open **Connect** and copy two connection strings:
   - `DATABASE_URL`: transaction pooler, port 6543, ending `?pgbouncer=true`. Used by the running API.
   - `DIRECT_URL`: session pooler, port 5432. Used by `prisma migrate`. The plain direct host is IPv6-only and fails on many networks.
3. `schema.prisma` reads both (`url` and `directUrl`).
4. Migrations live in `api/prisma/migrations/`:
   - `init` creates the tables.
   - `enable_rls` turns on Row Level Security on every app table, so Supabase's public REST API cannot read them. The API connects as the `postgres` role, which bypasses RLS, so the app is unaffected.
5. The seed (`npx prisma db seed`) was run once from a local machine, because Render's free tier has no shell. The admin password was then changed directly in the database, and admin credentials are not published.

## api/ (Render)

New **Web Service** → public Git repository `https://github.com/MWANGI-BUILDS/JASIRI-Minds-App`.

| Setting | Value |
|---|---|
| Region | Frankfurt (closest to the Supabase region) |
| Branch | `main` |
| Root directory | `api` |
| Runtime | Node (`NODE_VERSION=22`) |
| Build command | `npm install --include=dev && npx prisma migrate deploy && npm run build` |
| Start command | `node dist/main` |
| Health check path | `/support` |
| Instance type | Free |

Environment variables: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `ENCRYPTION_KEY` (64 hex characters), `CLIENT_URL`, `NODE_VERSION`. `PORT` is set by Render and read by the API.

- `--include=dev` is required because `@nestjs/cli` and `prisma` are dev dependencies.
- Migrations run in the build step, so waking the sleeping service stays fast.
- `CLIENT_URL` is the exact Vercel domain with no trailing slash. The API accepts several origins separated by commas.
- Check that `GET <api-url>/support` returns JSON.

## client/ (Vercel)

Deployed from a local clone of `main` with the Vercel CLI, because the repository belongs to a teammate's GitHub account. All commands are run inside `client/`:

```bash
cd client
vercel link
vercel env add VITE_API_URL --environment production    # the Render API URL, no trailing slash
vercel --prod
```

- Framework: Vite. Build command `npm run build`, output directory `dist`.
- `client/vercel.json` rewrites every path to `index.html`, so refreshing `/explore` works.
- Vite reads `VITE_API_URL` at build time, so the client must be redeployed after changing it.

## Issues resolved

| Problem | Cause | Fix |
|---|---|---|
| `npx prisma` offered to install Prisma 8 | The command was run from the repo root, where Prisma is not installed | Run Prisma commands from `api/`. The project uses Prisma 5.22 |
| `P1013: scheme is not recognized` | `DIRECT_URL` still held placeholder text | Replaced it with the real session pooler string |
| Seed failed against `localhost` | `api/.env` on disk was still the template, because the edit had not been saved | Rewrote the file and checked it with a masked `sed` command |
| Real secrets nearly committed | Values were pasted into `client/.env.example`, a tracked file | Caught with `git diff` before committing, discarded the change, rotated every secret, confirmed with `git log -S` that history was clean |
| Journal returned "Internal server error" | The `ENCRYPTION_KEY` had changed, so older entries failed AES-GCM authentication | Deleted the old test entries. The key must never change once real entries exist |
| Hidden carriage return in a generated key | Node on Windows adds `\r` to its output | Strip it with `tr -d '\r'` and check the key length is 64 |
| Published admin password in the README | The seed creates an admin with a default password | Changed the password in the database and removed the credentials from the README |
| `.gitignore` merge conflict | Two teammates each created the file | Kept both sets of rules |
| VS Code flagged `url` and `directUrl` as errors | The Prisma extension applies Prisma 7 rules, while the project uses Prisma 5 | Ignored. The CLI and migrations work |
| `vercel` said the codebase was not linked | The command was run from the repo root instead of `client/` | Run all Vercel commands from `client/` |
| `vercel env add` said the variable already exists | It had been saved by an earlier attempt | Checked the value with `vercel env pull`, then deployed |
| Browser blocked API calls (CORS) | `CLIENT_URL` on Render was still `http://localhost:5173` | Set it to the exact Vercel domain and let Render redeploy |

## Operations notes

- The free Render service sleeps when idle, so the first request can take about a minute. Open the app before a demo.
- Free Supabase projects can pause after inactivity. Restore the project from the dashboard if that happens.
- Never change `ENCRYPTION_KEY` once real journal entries exist.
- On Windows, generate keys with `node -p "require('crypto').randomBytes(32).toString('hex')" | tr -d '\r'`.
- To redeploy after `main` changes: Render → **Manual Deploy** → **Deploy latest commit**. For the client, run `vercel --prod` from `client/`.
