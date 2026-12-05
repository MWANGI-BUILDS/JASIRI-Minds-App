# JASIRI Minds

> Your mental wellness companion. A mobile-first web app for students and young adults in Kenya and South Africa (SDG 3: Good Health and Well-being).

**Team:** Michael Mwangi · Sandisiwe Phillip · Ann Waithera

**Live app:** `<add Vercel URL>`  
**Live API:** `<add Render URL>`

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

NestJS · Prisma · PostgreSQL · JWT / Passport · class-validator · Jest + Supertest · React 18 · Vite · React Router

## Setup

```bash
# 1. API
cd api
cp .env.example .env          # fill DATABASE_URL, JWT_SECRET, ENCRYPTION_KEY
npm install
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev             # http://localhost:3000

# 2. Client (new terminal)
cd client
cp .env.example .env          # VITE_API_URL=http://localhost:3000
npm install
npm run dev                   # http://localhost:5173
```

Demo logins after seeding: `demo@jasiri.app` / `Password123!` and `admin@jasiri.app` / `Admin123!`.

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

Add screenshots of: splash, home, breathing player, explore, events, check-in, profile.

## Safety and privacy notes

JASIRI Minds is not a medical service and does not diagnose. Verify every crisis number in `api/prisma/seed.ts` before launch. Collect only what is needed, and follow POPIA (South Africa) and the Kenya Data Protection Act.
