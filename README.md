# JASIRI Minds

> Your mental wellness companion. A mobile-first web app for students and young adults in Kenya and South Africa (SDG 3: Good Health and Well-being).

**Team:** Michael Mwangi · Sandisiwe Phillip · Ann Waithera

**Live app:** https://jasiri-minds.vercel.app  
**Live API:** https://jasiri-minds-app.onrender.com

## Why this project (SDG 3)

UN Sustainable Development Goal 3 asks for good health and well-being for all, including mental health. Many students and young adults in Kenya and South Africa face stress and low mood but have little affordable, private support. JASIRI Minds gives them guided breathing, mood tracking with weekly insights, a private encrypted journal, community events, and crisis lines they can reach without signing up.

## Features

- Splash screen, sign up and log in (JWT, bcrypt-hashed passwords, USER / ADMIN roles)
- Home: personalised plans (create, start, delete) and recommended breathing exercises
- Explore: debounced search plus category filter, bookmark exercises
- Guided breathing player: animated ring, Inhale / Hold / Exhale countdown, pause, back 15 s, forward 30 s
- Events: upcoming sessions with RSVP, capacity limits and cancellation
- Daily mood check-in with **weekly insights** (streak, average, trend): our advanced feature
- Private journal, encrypted at rest with AES-256-GCM (no admin route can read entries)
- Crisis support lines for Kenya and South Africa, reachable without signing in
- Admin-only API routes to add exercises and events

## Tech stack

NestJS · Prisma · PostgreSQL (Supabase, with Row Level Security) · JWT / Passport · class-validator · Jest + Supertest · React 18 · Vite · React Router

Hosted on Vercel (client), Render (API) and Supabase (database).

## Setup

```bash
# 1. API
cd api
cp .env.example .env     # fill DATABASE_URL, DIRECT_URL, JWT_SECRET, ENCRYPTION_KEY
npm install
npx prisma migrate dev   # applies the migrations in api/prisma/migrations
npx prisma db seed
npm run start:dev        # http://localhost:3000

# 2. Client (new terminal)
cd client
cp .env.example .env     # VITE_API_URL=http://localhost:3000
npm install
npm run dev              # http://localhost:5173
```

Database: use a local PostgreSQL or a hosted one such as Supabase. For Supabase,
`DATABASE_URL` is the transaction pooler string (port 6543, add `?pgbouncer=true`) and
`DIRECT_URL` is the session pooler string (port 5432). For a local database, set both to the same URL.
Generate secrets with `node -p "require('crypto').randomBytes(32).toString('hex')"`.

Demo login after seeding: `demo@jasiri.app` / `Password123!`

## Tests

```bash
cd api
npm test          # unit tests (mocked Prisma): auth, plans, exercises, mood streaks, journal encryption, event capacity
npm run test:e2e  # e2e: 401/403 role checks, DTO validation, public support route
```

## API overview

| Area | Routes |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `PATCH /users/me` |
| Exercises | `GET /exercises?q=&category=`, `/recommended`, `/favourites/mine`, `/:id`, `POST` (ADMIN), `POST/DELETE /:id/favourite` |
| Plans | `GET/POST /plans`, `DELETE /plans/:id` |
| Mood | `POST /mood`, `GET /mood`, `GET /mood/insights` |
| Journal | `GET/POST /journal`, `DELETE /journal/:id` |
| Events | `GET /events`, `POST /events` (ADMIN), `POST/DELETE /events/:id/rsvp` |
| Support | `GET /support?country=KE` (public) |


## Screenshots

| | | |
|---|---|---|
| ![Splash](docs/screenshots/01-splash.png) | ![Login](docs/screenshots/02-login.png) | ![Home](docs/screenshots/03-home.png) |
| ![Recommended exercises](docs/screenshots/04-home-exercises.png) | ![Explore](docs/screenshots/05-explore.png) | ![Breathing player](docs/screenshots/06-breathing.png) |
| ![Events](docs/screenshots/07-events.png) | ![Mood check-in](docs/screenshots/08-checkin-mood.png) | ![Journal](docs/screenshots/09-journal.png) |
| ![Profile](docs/screenshots/10-profile.png) | ![Support](docs/screenshots/11-support.png) | |

### Live deployment

| | |
|---|---|
| ![Live home](docs/screenshots/12-live-home.png) | ![Live check-in](docs/screenshots/13-live-checkin.png) |

## More documentation

- [DEPLOYMENT.md](DEPLOYMENT.md): how the app was deployed and the issues we resolved
- [CONTRIBUTIONS.md](CONTRIBUTIONS.md): what each team member built
- [docs/TEAM_SPLIT.md](docs/TEAM_SPLIT.md) and [docs/BRANCHING.md](docs/BRANCHING.md): ownership and workflow

## Safety and privacy notes

JASIRI Minds is not a medical service and does not diagnose. Crisis numbers were checked against each organisation's official website on 05/12/2026. Collect only what is needed, and follow POPIA (South Africa) and the Kenya Data Protection Act.
