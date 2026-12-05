# Contributions

Roles: **Michael** = Team Lead / PM + Backend Lead · **Sandisiwe** = Frontend Lead · **Ann** = Database + QA & Deployment Lead.
Every file has exactly one owner (see `docs/TEAM_SPLIT.md`). Edit your entry so it reflects what you personally did, and add your pull request links.

## Michael Mwangi: Team Lead, Auth and Mood Insights

- **Repo and config:** GitHub repo setup, branching rules, `api/` config (`package.json`, `tsconfig`, `nest-cli.json`, `.env.example`), `main.ts`, `app.module.ts`, README
- **API:** `auth` (register, login, JWT strategy, `JwtAuthGuard`, `RolesGuard`, `@Roles`), `users` (profile), `mood` (check-ins plus the **weekly insights advanced feature**)
- **Client:** `AuthContext`, `ProtectedRoute`, `SplashPage`, `LoginPage`, `RegisterPage`, `ProfilePage`, `CheckInPage` and `MoodTab`
- **Tests:** `auth.service.spec.ts`, `mood.utils.spec.ts`

## Sandisiwe Phillip: Frontend Lead, Exercises and Player

- **Client foundation:** Vite config, `index.html`, `main.jsx`, `App.jsx` routes, `index.css` design system, `lib/api.js`, `Icon`, `Logo`, `BottomNav`, `AppLayout`
- **Client pages:** `HomePage` (plans, recommended, create-plan modal), `ExplorePage`, `BreathingPage` (animated player), `ExerciseCard`, `ExerciseArt`, `lib/breathing.js`
- **API:** `exercises` (search, filter, bookmarks, admin create), `plans` (create, list, owner-only delete)
- **Tests:** `exercises.service.spec.ts`, `plans.service.spec.ts`
- **Docs:** screenshots and UI walkthrough for the demo

## Ann Waithera: Database, QA and Deployment

- **Database:** `schema.prisma`, migrations, `seed.ts` (exercises, events, crisis contacts, demo users), Prisma module and service, hosted PostgreSQL
- **API:** `support` (public crisis contacts), `journal` (AES-256-GCM encryption), `events` (RSVP with capacity checks, admin create)
- **Client:** `SupportPage`, `EventsPage`, `JournalTab`
- **Tests:** `app.e2e-spec.ts` (401/403/validation), `journal.service.spec.ts`, `events.service.spec.ts`
- **QA and Ops:** full regression pass, `DEPLOYMENT.md`, deploying API and client, demo rehearsal

## Shared

Everyone reviews at least one teammate's pull request before merge into `main`, and everyone presents their own section on demo day.
