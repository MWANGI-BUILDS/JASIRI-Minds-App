# Team split and how to push

## Roles

| Person | Role | Owns |
|---|---|---|
| Michael Mwangi | Team Lead / PM, Backend Lead | repo + api config, auth, users, mood insights, login/register/profile/check-in UI |
| Sandisiwe Phillip | Frontend Lead | client foundation + design system, exercises, plans, Home, Explore, Breathing player |
| Ann Waithera | Database, QA and Deployment Lead | schema, migrations, seed, support, journal, events, e2e tests, deployment, Support/Events/Journal UI |

## File ownership

### Michael
```
.gitignore  README.md  CONTRIBUTIONS.md  docs/BRANCHING.md  docs/TEAM_SPLIT.md
api/package.json  api/package-lock.json  api/tsconfig.json  api/tsconfig.build.json  api/nest-cli.json
api/.gitignore  api/.env.example  api/test/jest-e2e.json
api/src/main.ts  api/src/app.module.ts
api/src/auth/**  api/src/users/**  api/src/mood/**
client/src/context/AuthContext.jsx  client/src/components/ProtectedRoute.jsx
client/src/pages/SplashPage.jsx  LoginPage.jsx  RegisterPage.jsx  ProfilePage.jsx
client/src/pages/CheckInPage.jsx  client/src/pages/checkin/MoodTab.jsx
```

### Sandisiwe
```
client/package.json  client/package-lock.json  client/vite.config.js  client/vercel.json
client/.env.example  client/.gitignore  client/index.html
client/src/main.jsx  App.jsx  index.css  lib/api.js  lib/breathing.js  lib/useExercises.js
client/src/components/Icon.jsx  Logo.jsx  BottomNav.jsx  AppLayout.jsx  ExerciseArt.jsx  ExerciseCard.jsx
client/src/pages/HomePage.jsx  ExplorePage.jsx  BreathingPage.jsx
api/src/exercises/**  api/src/plans/**
```

### Ann
```
DEPLOYMENT.md
api/prisma/schema.prisma  api/prisma/seed.ts  api/src/prisma/**
api/src/support/**  api/src/journal/**  api/src/events/**
api/test/app.e2e-spec.ts
client/src/pages/SupportPage.jsx  EventsPage.jsx  checkin/JournalTab.jsx
```

## Push order (so `main` always builds)

1. **Michael** creates the repo `jasiri-minds`, adds Sandisiwe and Ann as collaborators, pushes `.gitignore` and `README.md` to `main`.
2. **Ann** (PR 1): database layer: `api/prisma/**`, `api/src/prisma/**`.
3. **Michael** (PR 2): API config, `main.ts`, `app.module.ts`, `auth`, `users`, `mood`.
4. **Sandisiwe** (PR 3): client foundation and shared components, then (PR 4) exercises, plans, Home, Explore, Breathing.
5. **Ann** (PR 5): support, journal, events and their pages. **Michael** (PR 6): auth and check-in pages.
6. **Ann** (PR 7): e2e tests, then `DEPLOYMENT.md` after deploying.

Review rotation: Michael reviews Sandisiwe, Sandisiwe reviews Ann, Ann reviews Michael.

## Commands (each person, from their own copy of the files)

```bash
git clone https://github.com/<owner>/jasiri-minds.git
cd jasiri-minds
git checkout -b <name>/<short-topic>          # e.g. ann/database-layer
# copy your files into the repo, keeping the same folder paths
git add <your files>
git commit -m "feat(db): add prisma schema and seed"
git push -u origin <name>/<short-topic>
# open a Pull Request into main on GitHub, ask a teammate to review, then merge
git checkout main && git pull
```

Commit in small steps (one module or page per commit) so the history shows real work. Do not copy teammates' files into your branch.
