# Deployment

Fill in the **Issues resolved** sections with what actually happened to your team.

## api/ (Render + managed PostgreSQL)

1. Create a PostgreSQL database on Render. Copy its **Internal/External Database URL**.
2. Commit the Prisma migration folder (`npx prisma migrate dev --name init` locally, then `git add api/prisma/migrations`).
3. New **Web Service** → connect repo → root directory `api`.
   - Build command: `npm install && npx prisma generate && npm run build`
   - Start command: `npx prisma migrate deploy && node dist/main`
4. Environment variables: `DATABASE_URL`, `JWT_SECRET` (long random), `ENCRYPTION_KEY` (64 hex chars; losing it makes old journal entries unreadable), `CLIENT_URL` (exact Vercel URL, no trailing slash).
5. One-off seed: Render shell → `npx prisma db seed`.
6. Check `GET <api-url>/support` returns JSON.

## client/ (Vercel)

1. Import repo → root directory `client`, framework Vite.
2. Environment variable `VITE_API_URL=<Render API URL>`.
3. `client/vercel.json` already rewrites all paths to `index.html`, so refreshing `/explore` works.
4. Redeploy after changing env vars (Vite bakes them in at build time).

## Issues resolved

- API / CORS: _e.g. blocked origin until `CLIENT_URL` matched the Vercel URL exactly._
- API / Prisma: _e.g. crash on boot until `prisma generate` was in the build command._
- Client: _e.g. 404 on refresh until `vercel.json` rewrite was added._
