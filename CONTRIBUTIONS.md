# Contributions

Roles: **Michael** = Team Lead / PM + Backend Lead · **Sandisiwe** = Frontend Lead · **Ann** = Database + QA & Deployment Lead.
Every file has exactly one owner (see `docs/TEAM_SPLIT.md`). Edit your entry so it reflects what you personally did, and add your pull request links.

## Michael Mwangi: Team Lead, Auth and Mood Insights

- **Repo and config:** GitHub repo setup, branching rules, `api/` config (`package.json`, `tsconfig`, `nest-cli.json`, `.env.example`), `main.ts`, `app.module.ts`, README
- **API:** `auth` (register, login, JWT strategy, `JwtAuthGuard`, `RolesGuard`, `@Roles`), `users` (profile), `mood` (check-ins plus the **weekly insights advanced feature**)
- **Client:** `AuthContext`, `ProtectedRoute`, `SplashPage`, `LoginPage`, `RegisterPage`, `ProfilePage`, `CheckInPage` and `MoodTab`
- **Tests:** `auth.service.spec.ts`, `mood.utils.spec.ts`
-  **Docs:** https://github.com/MWANGI-BUILDS/JASIRI-Minds-App/pull/3 

## Sandisiwe Phillip: Frontend Lead, Exercises and Player

- **Client foundation:** Vite config, `index.html`, `main.jsx`, `App.jsx` routes, `index.css` design system, `lib/api.js`, `Icon`, `Logo`, `BottomNav`, `AppLayout`
- **Client pages:** `HomePage` (plans, recommended, create-plan modal), `ExplorePage`, `BreathingPage` (animated player), `ExerciseCard`, `ExerciseArt`, `lib/breathing.js`
- **API:** `exercises` (search, filter, bookmarks, admin create), `plans` (create, list, owner-only delete)
- **Tests:** `exercises.service.spec.ts`, `plans.service.spec.ts`
- **Docs:** https://github.com/MWANGI-BUILDS/JASIRI-Minds-App/pull/2  and UI walkthrough for the demo

## Ann Waithera: Database, QA and Deployment

- **Database:** `schema.prisma` (10 models, composite keys, indexes), `seed.ts`, Prisma module and service, Supabase PostgreSQL setup, `init` and `enable_rls` migrations, `directUrl` configuration
- **API:** `support` (public crisis contacts), `journal` (AES-256-GCM encryption), `events` (RSVP with capacity checks, admin create)
- **Client:** `SupportPage`, `EventsPage`, `JournalTab`
- **Tests:** `app.e2e-spec.ts` (401/403/validation), `journal.service.spec.ts`, `events.service.spec.ts`
- **QA and Ops:** ran the unit and e2e suites on the merged `main`, regression pass of every page locally and on the live site, diagnosed the seed, environment and encryption-key problems, rotated secrets, changed the admin password, took the screenshots in `docs/screenshots`, wrote `DEPLOYMENT.md`, deployed the API on Render and the client on Vercel
- **Pull requests:** #1 (database layer), #4 and #6 (documentation and screenshots)
- Pull request #4 was merged by me before anyone had reviewed it, because I did not realise our branching rule required an approval first. I then reverted it (#5) and reapplied the same changes through #6, which, like #7, #8 and #9, has an approving review from a teammate on GitHub.
## Shared

Everyone reviews at least one teammate's pull request before merge into `main`, and everyone presents their own section on demo day.
