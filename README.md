# NextPlay Collective

Rule-based NIL (Name, Image, Likeness) matchmaking between college or early-career athletes and brands. Every athlete-brand pair gets a 0-100 score from six weighted rules plus a one-sentence "why this matched" explanation, with no machine learning anywhere. A Next.js web app sits on an Express + Prisma + PostgreSQL API, and it can also run with no backend at all on a copy of the seed data bundled into the browser.

![Overview: every data call from the web pages goes through lib/api.ts, which either fetches the Express API backed by PostgreSQL or calls an offline store that runs a copy of the matching engine over an embedded dataset and localStorage](docs/figures/overview.svg)

*Figure 1 - where a data call goes. Pages only talk to `lib/api.ts`. `NEXT_PUBLIC_OFFLINE` decides whether it fetches the Express API or calls the offline store, which scores pairs with its own copy of the matching engine.*

> **Mission:** Empower athletes to monetize their influence on their own terms, and help brands discover genuine voices who embody their values. We believe the best partnerships are built on alignment, not algorithms.

## Setup & Run

Offline, no database and no API:

```bash
npm install
echo 'NEXT_PUBLIC_OFFLINE="true"' > apps/web/.env.local
npm run dev:web
```

Site is on http://localhost:3000. It runs on the 13 athletes, 9 brands and 5 campaigns in `apps/web/lib/offline/dataset.ts` and keeps new form submissions in the browser's `localStorage`. Fill in `/join/athlete` or `/join/brand` to get a dashboard with scored matches, or open `/search`.

Full stack, needs PostgreSQL:

```bash
cp .env.example apps/api/.env
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Before the `db:` commands, edit `apps/api/.env` (table below) and put these two lines in `apps/web/.env.local`:

```
NEXT_PUBLIC_OFFLINE="false"
NEXT_PUBLIC_API_URL="http://localhost:4000"
```

Web is on http://localhost:3000, API on http://localhost:4000. `GET /api/health` answers `{ "ok": true }`.

| Variable | Used by | Default | Notes |
|----------|---------|---------|-------|
| `DATABASE_URL` | API, Prisma | none | PostgreSQL connection string |
| `JWT_SECRET` | API | none | at least 32 characters |
| `JWT_EXPIRES_IN` | API | `7d` | token lifetime |
| `FIELD_ENCRYPTION_KEY` | API | none | 64 lowercase hex characters. `.env.example` has the command to generate one |
| `PORT` | API | `4000` | |
| `CORS_ORIGIN` | API | `http://localhost:3000` | the one origin the API accepts |
| `NODE_ENV` | API | `development` | `development`, `production` or `test` |
| `NEXT_PUBLIC_API_URL` | web | `http://localhost:4000` | where the live API is |
| `NEXT_PUBLIC_OFFLINE` | web | unset | `"true"`, `"false"` or unset (see How It Works) |

- the seed creates three accounts: `athlete@demo.com` (owns the Alex Thompson profile), `brand@demo.com` (owns FitPulse Nutrition) and `admin@demo.com` (role `ADMIN`). They share one demo password, set in `apps/api/prisma/seed.ts` and printed when the seed finishes
- for a local database: `brew install postgresql@14`, or `docker run -d -e POSTGRES_PASSWORD=<password> -p 5432:5432 postgres:14` (then use the same password in `DATABASE_URL`)

Commands come from the three `package.json` files, `.env.example` and the previous README. They were not re-run for this write-up.

## How It Works

### Live, offline or auto

`fetch` is called in one place, `apiFetch()` in `apps/web/lib/api.ts`. Every data call from a page goes through `route()` in the same file, which picks a back end from `NEXT_PUBLIC_OFFLINE`:

| Value | What happens |
|-------|--------------|
| `"true"` | offline only - calls go to `lib/offline/store.ts` (embedded dataset + `localStorage` + browser copy of the engine) |
| `"false"` | live only - `fetch` to the Express API at `NEXT_PUBLIC_API_URL` |
| unset | auto - tries the live API first and falls back to the offline store on a network error (not on a 4xx or 5xx reply) |

Nothing in the repo sets the variable, so a fresh clone runs in auto mode.

The offline store mirrors the client functions one for one. Its 13 athletes and 9 brands carry the same profile data as `apps/api/prisma/seed.ts` (in a different order). Its 5 campaigns are its own, not the seed's, and every date in them is 1970-01-01. Matches are not stored offline - they are scored again on every read.

### What a live form submit does

1. the page posts the form JSON to `POST /api/forms/athlete` or `POST /api/forms/brand`
2. `routes/forms.ts` validates it with Zod and creates a `User` (bcrypt hash) only when both `email` and `password` are present
3. for athletes, the three demographic fields are encrypted with AES-256-GCM only if `demographicsConsent` is true, then the profile row is created
4. the payload is also saved as an `InterestSubmission` row
5. `computeMatchesForAthlete()` or `computeMatchesForBrand()` scores the new profile against every profile on the other side and upserts a `Match` row for each pair that scores 1 or more
6. the reply is `{ athlete, matches }` or `{ brand, matches }`, sorted by score, and the page links to `/dashboard/athlete/<id>` or `/dashboard/brand/<id>`

Stored matches are then read back by `GET /api/matches/...` and the dashboard routes.

### Matching rules

`scoreMatch(athlete, brand)` in `apps/api/src/matching/engine.ts` computes six sub-scores from 0 to 100 and adds them up with fixed weights. "Jaccard" below is shared tags / all distinct tags x 100, case-insensitive, rounded to a whole number (two empty lists count as 100, one empty list as 0).

| Sub-score | Weight | Rule |
|-----------|--------|------|
| `audienceFit` | 0.30 | Jaccard of the two `targetAudience` lists, plus `(athlete.audienceFit - 50) / 50 * 20` (so -20 to +20), clamped to 0-100 |
| `sport` | 0.25 | Jaccard of `athlete.sports` against `brand.interestAreas` + `brand.values`. 50 if the brand lists neither |
| `geography` | 0.15 | 70 if the brand's `geographicFocus` is empty or has a `national` or `online` tag. Otherwise Jaccard of the two lists |
| `values` | 0.15 | Jaccard of the two `values` lists |
| `budget` | 0.10 | 100 if the two ranges overlap, 60 if the gap is within 10% of the wider range, 20 otherwise. 50 if either side gave no budget |
| `opportunity` | 0.05 | Jaccard of `contractTypes` + `opportunityTypes` on each side. 100 if both sides are empty, 50 if one is |

The score is `Math.round` of the weighted sum. `incomeRange` is collected and stored but is not part of it. `explainMatch()` then sorts the six sub-scores (the raw ones, not the weighted ones) and builds the sentence from the top two:

- top sub-score 80 or more - `Strong match on X`, plus `and Y` if the second is 60 or more
- top sub-score 60 or more - `Good fit on X`, plus `and Y` if the second is 50 or more
- anything lower - `Potential opportunity aligned on X`
- then a detail clause picked by the top rule, for example `you both target <the brand's first audience tag>`

![Worked example: the seed pair Alex Thompson and FitPulse Nutrition gets sub-scores of 78.2, 0, 70, 50, 100 and 57, a weighted sum of 54.31 and a score of 54, and the sentence names budget and audience fit](docs/figures/example.svg)

*Figure 2 - one real pair from the seed data, the highest-scoring of its 117 pairs. Worked out by hand from the rules in `engine.ts` and the profiles in `seed.ts` (illustrative, the app was not run).*

Worked out the same way, the 117 seed pairs score between 10 and 54. `sport` is 0 for all but one of them, because the seed brands' `interestAreas` hold topics like `fitness` and `apparel` rather than sport names.

`apps/web/lib/offline/engine.ts` is a second copy of the same rules for offline mode. The 13 tests in `apps/api/src/matching/engine.test.ts` run against the API copy.

## What Exists Where

| Piece | Web | API |
|-------|-----|-----|
| Interest forms | `/join/athlete` (5 steps), `/join/brand` (4 steps) | `POST /api/forms/athlete`, `POST /api/forms/brand` |
| Dashboards | `/dashboard/athlete/[id]`, `/dashboard/brand/[id]` | `GET /api/dashboard/athlete/:id`, `GET /api/dashboard/brand/:id` |
| Search | `/search` | `GET /api/search` |
| Match cards | `MatchCard` flip card on both dashboards | `GET /api/matches/athlete/:id`, `GET /api/matches/brand/:id` |
| Register and login | client functions in `lib/api.ts`, no page yet | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| Campaigns | read-only list on the brand dashboard | `GET`, `POST`, `PUT /api/campaigns` |
| Profile edit | client functions in `lib/api.ts`, no page yet | `PUT /api/athletes/:id`, `PUT /api/brands/:id` |
| Recompute all matches | - | `POST /api/matches/recompute` (`ADMIN`) |
| Encrypted demographics | consent checkbox and three fields in the athlete form | `crypto.ts`, `*Enc` columns |
| Light and dark theme | toggle in the navbar, saved in `localStorage` | - |

## What's In The Repo

```
nextplay-collective/
├── README.md
├── CONTRACT.md              build contract: stack, routes, payload shapes, design tokens
├── .env.example             env template for both apps
├── package.json             npm workspaces root (apps/api, apps/web)
├── apps/
│   ├── api/
│   │   ├── prisma/
│   │   │   ├── schema.prisma    6 models, 5 enums
│   │   │   └── seed.ts          3 users, 13 athletes, 9 brands, 5 campaigns, then recomputeAll()
│   │   └── src/
│   │       ├── index.ts         Express entry: CORS, 1mb JSON limit, /api/health, router
│   │       ├── env.ts           Zod check of the env vars
│   │       ├── db.ts            Prisma client
│   │       ├── crypto.ts        encryptField() / decryptField(), AES-256-GCM
│   │       ├── types.ts         MatchView, AthleteForm, BrandForm
│   │       ├── auth/            jwt.ts, password.ts, middleware.ts (requireAuth, optionalAuth, requireRole)
│   │       ├── lib/             errors.ts (ApiError, handlers), validate.ts (Zod wrapper)
│   │       ├── routes/          auth, forms, athletes, brands, matches, search, campaigns, dashboard
│   │       └── matching/        engine.ts (rules), engine.test.ts, service.ts (scores + Match rows)
│   └── web/
│       ├── app/                 layout, globals.css, / , /about, /join/athlete, /join/brand,
│       │                        /dashboard/athlete/[id], /dashboard/brand/[id], /search
│       ├── components/
│       │   ├── ui/              Button, Card, Input, Textarea, Select, MultiSelect, TagInput, Tag,
│       │   │                    Tooltip, ThemeToggle, Logo, SportIcon (+ Button and Tag stories)
│       │   ├── layout/          Navbar, Footer
│       │   ├── home/            Hero, StatBand, HowItWorks, ValueProps, FeaturedMatches
│       │   ├── forms/           FormShell (step wizard), Field
│       │   ├── match/           MatchCard (+ stories)
│       │   ├── dashboard/       ProfileHeader, AnalyticsPanel, MatchList, CampaignTracker
│       │   └── search/          SearchBar, FilterRail, ResultGrid
│       ├── lib/
│       │   ├── api.ts           typed client, mode switch, token in localStorage
│       │   ├── offline/         dataset.ts, engine.ts, store.ts
│       │   ├── types.ts         enums, option lists (24 sports, 16 values, 12 audiences), shapes
│       │   ├── theme.tsx        light / dark context
│       │   └── utils.ts         cn(), number and currency formatting
│       ├── scripts/shoot.mjs    Playwright screenshot script
│       ├── .storybook/          main.ts, preview.tsx
│       └── tailwind.config.ts, next.config.mjs, postcss.config.mjs
└── docs/
    ├── ARCHITECTURE.md
    ├── STYLE_GUIDE.md
    ├── screenshot.mjs           second screenshot script
    └── figures/                 the two figures in this README
```

## API Reference

All routes are under `/api`. Protected routes take `Authorization: Bearer <token>`. Errors come back as `{ error: { code, message, details? } }` with 400, 401, 403, 404 or 500.

### Authentication

| Method | Endpoint | Body | Response | Auth |
|--------|----------|------|----------|------|
| POST | `/auth/register` | `{ email, password, role }` | `{ token, user }` | none. `role` is `ATHLETE` or `BRAND`, password 8+ characters |
| POST | `/auth/login` | `{ email, password }` | `{ token, user }` | none |
| GET | `/auth/me` | - | `{ user, profile }` | Bearer |

### Interest Forms

| Method | Endpoint | Body | Response | Auth |
|--------|----------|------|----------|------|
| POST | `/forms/athlete` | `AthleteForm` | `{ athlete, matches }` | none |
| POST | `/forms/brand` | `BrandForm` | `{ brand, matches }` | none |

Both shapes are in `apps/api/src/types.ts` and `CONTRACT.md` section 5. `sports` needs at least one entry.

### Athletes and Brands

| Method | Endpoint | Query or body | Response | Auth |
|--------|----------|---------------|----------|------|
| GET | `/athletes` | `sport, geo, audienceMin, budgetMin, values, q, take, skip` | `{ items, total }`, most followers first | none |
| GET | `/athletes/:id` | - | the profile, without the demographic columns | none |
| PUT | `/athletes/:id` | profile fields (not the demographics) | the updated profile | Bearer, owner or `ADMIN` |
| GET | `/brands` | `geo, values, budgetMin, q, take, skip` | `{ items, total }`, newest first | none |
| GET | `/brands/:id` | - | the profile | none |
| PUT | `/brands/:id` | profile fields | the updated profile | Bearer, owner or `ADMIN` |

`take` defaults to 20 and is capped at 100.

### Matches

| Method | Endpoint | Response | Auth |
|--------|----------|----------|------|
| GET | `/matches/athlete/:athleteId` | `{ items: MatchView[] }` | none |
| GET | `/matches/brand/:brandId` | `{ items: MatchView[] }` | none |
| POST | `/matches/recompute` | `{ count }` | Bearer, `ADMIN` |

The two GETs read stored `Match` rows, best score first, and compute them on the spot if the profile has none.

### Search

| Method | Endpoint | Query | Response | Auth |
|--------|----------|-------|----------|------|
| GET | `/search` | `q, type, sport, geo, audienceMin, budgetMin, budgetMax, values` | `{ athletes, brands }` | none |

`type` is `athlete`, `brand` or `all`. `q` is a case-insensitive substring match over the text fields (name, bio and school for athletes, name, description, industry and `interestFreeText` for brands) and the tag lists. At most 100 rows per type are loaded before `q` is applied.

### Campaigns

| Method | Endpoint | Query or body | Response | Auth |
|--------|----------|---------------|----------|------|
| GET | `/campaigns` | `?brandId=` | `{ items }` | Bearer, brand owner or `ADMIN` |
| POST | `/campaigns` | `{ brandId, name, athleteId?, status?, budget?, startDate?, endDate?, notes? }` | `{ campaign }` | Bearer, role `BRAND` and owner of the brand |
| PUT | `/campaigns/:id` | `{ name?, status?, athleteId?, budget?, startDate?, endDate?, notes? }` | `{ campaign }` | Bearer, role `BRAND` and owner of the brand |

`status` is one of `DRAFT`, `ACTIVE`, `PAUSED`, `COMPLETED`, `CANCELLED`.

### Dashboards and Health

| Method | Endpoint | Response | Auth |
|--------|----------|----------|------|
| GET | `/dashboard/athlete/:id` | `{ profile, matches, analytics, submissions }` | Bearer, owner or `ADMIN` |
| GET | `/dashboard/brand/:id` | `{ profile, matches, campaigns }` | Bearer, owner or `ADMIN` |
| GET | `/health` | `{ ok: true }` | none |

## Data, Auth & Privacy

- six Prisma models - `User`, `AthleteProfile`, `BrandProfile`, `Match`, `Campaign`, `InterestSubmission`. Tag fields are PostgreSQL `String[]` columns
- a profile can exist without a `User` (`userId` is optional) - the forms create the account only when email and password are both sent
- `Match` is unique on `[athleteId, brandId]`, indexed on `(athleteId, score)` and `(brandId, score)`, and only written when the score is 1 or more
- passwords - `bcryptjs` with 10 salt rounds
- JWT - payload `{ sub, role, email }`, signed with `JWT_SECRET`, lifetime `JWT_EXPIRES_IN` (default `7d`). No session state on the server. The web client keeps a token in `localStorage` under `npc-auth-token`
- roles - `ATHLETE`, `BRAND`, `ADMIN`. `/auth/register` accepts the first two, so the only `ADMIN` is the one the seed creates. `ADMIN` can read any dashboard, update any profile, list any brand's campaigns and recompute all matches
- demographics (`genderIdentity`, `race`, `ethnicity`) - encrypted with AES-256-GCM (16-byte random IV, stored as `base64(iv):base64(tag):base64(ciphertext)`) into `genderIdentityEnc`, `raceEnc` and `ethnicityEnc`, and only when `demographicsConsent` is true
- they are decrypted in one place, `GET /dashboard/athlete/:id`, for the owner or an `ADMIN`. The list, detail and search routes drop the `*Enc` columns
- `InterestSubmission.payload` keeps the full validated form payload of every submission as JSON. That includes `password` and the three demographic fields as typed (they are encrypted only in the profile row)
- consent is set once, by the athlete form. There is no route yet to change it, export data or delete an account
- offline mode keeps none of email, password or the demographic fields - `store.ts` leaves them out of the saved profile
- the About page and the footer state that the platform is undergoing a privacy and cybersecurity review coordinated with the Division of Information Technology (DoIT)

## Web App Pages

- `/` - `Hero`, `StatBand`, `HowItWorks`, `ValueProps`, `FeaturedMatches` and a closing call to action. "Find Your Match" goes to `/join/athlete`, "Start Scouting" to `/join/brand`
- `/about` - mission, values and the privacy notice
- `/join/athlete` - 5 steps: profile basics, reach and engagement, partnership preferences, account plus optional demographics, review
- `/join/brand` - 4 steps: brand overview, partnership criteria, budget and account, review
- both forms check each step in the page (`validateStep()`), the API validates again with Zod, and success links to the new dashboard
- `/dashboard/athlete/[id]` - `ProfileHeader`, `AnalyticsPanel` (followers, engagement rate, self-rated fit, top score, match count) and a `MatchList` of flip cards
- `/dashboard/brand/[id]` - `ProfileHeader`, a `MatchList` titled "Scouted Athletes" and a read-only `CampaignTracker` grouped by status
- `/search` - search box plus a filter rail (type, sport, geography, audience minimum, budget, values). Results are one list of athletes and one of brands
- `MatchCard` - click, Enter or Space flips it. Front: photo or logo, name, two stats, tags, score gauge. Back: the explanation sentence and six breakdown bars with tooltips

## Design System

- neo-brutalist "Jersey" theme - flat colour blocks, 3px borders, hard offset shadows (`shadow-brut` is `4px 4px 0 0`), 3px corners (`rounded-brut`), no colour gradients. Tokens are in `apps/web/tailwind.config.ts` and `apps/web/app/globals.css`
- ten semantic colour tokens backed by CSS variables: `ink`, `surface`, `surface-2`, `line`, `chalk`, `chalk-dim`, `blaze`, `volt`, `azure`, `gold`
- light by default. The navbar toggle swaps `light` and `dark` on `<html>` and saves the choice in `localStorage` under `npc-theme`
- fonts - Archivo (700, 800, 900) for display and Inter for body, both through `next/font/google`
- motion - framer-motion for hovers, step transitions and the card flip. `globals.css` cuts animation and transition durations under `prefers-reduced-motion: reduce`
- accessibility in the code - `role="button"`, `aria-pressed` and a keyboard flip on `MatchCard`, `aria-describedby` on tooltips, `role="alert"` on field errors, a `focus-ring` utility (the previous README reports contrast checks with Lighthouse and axe)

## Scripts

From the root `package.json`:

```bash
npm run dev            # API and web together (the API is backgrounded with &, so use a POSIX shell)
npm run dev:api        # tsx watch src/index.ts, port 4000
npm run dev:web        # next dev -p 3000
npm run build          # build:api, then build:web
npm run build:api      # tsc into apps/api/dist
npm run build:web      # next build
npm run db:generate    # prisma generate
npm run db:migrate     # prisma migrate dev
npm run db:seed        # tsx prisma/seed.ts
npm run db:reset       # prisma migrate reset --force (drops the data)
npm run typecheck      # tsc --noEmit in both apps
```

Only in the workspaces:

```bash
npm run test --workspace=apps/api             # tsx --test "src/**/*.test.ts"
npm run start --workspace=apps/api            # node dist/index.js
npm run db:deploy --workspace=apps/api        # prisma migrate deploy
npm run db:push --workspace=apps/api          # prisma db push
npm run start --workspace=apps/web            # next start -p 3000
npm run lint --workspace=apps/web             # next lint
npm run storybook --workspace=apps/web        # storybook dev -p 6006
npm run build-storybook --workspace=apps/web  # storybook build
```

## Tests, Storybook & Screenshots

- tests - 13 cases in `apps/api/src/matching/engine.test.ts` on `node:test` and `node:assert`, run through `tsx --test`. They cover high and low totals, the geography wildcard, the budget cases, case-insensitive tags and the explanation text
- Storybook - `apps/web/.storybook/main.ts` (framework `@storybook/nextjs`, addons essentials and a11y) plus three story files: `Button.stories.tsx`, `Tag.stories.tsx`, `MatchCard.stories.tsx`
- screenshots - `apps/web/scripts/shoot.mjs` takes 8 shots with `playwright-core` (it sets the theme in `localStorage` first, plus an offline token for the two dashboard shots). `docs/screenshot.mjs` covers 5 routes in both themes. Both write PNGs to `docs/screenshots/`, which is gitignored
- more docs - `CONTRACT.md` (the build contract the code was written against), `docs/ARCHITECTURE.md` and `docs/STYLE_GUIDE.md`

## Deployment Notes

The repo has no deployment config (no Dockerfile, `vercel.json`, `render.yaml` or `fly.toml`). The previous README pointed at Vercel for the web app and Render, Railway or Fly.io for the API. What the code needs either way:

- web - `npm run build --workspace=apps/web`, then `npm run start --workspace=apps/web`. Set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_OFFLINE` for the build. With `NEXT_PUBLIC_OFFLINE="true"` there is nothing else to deploy
- API - `npm run build --workspace=apps/api`, then `npm run start --workspace=apps/api` (the root has no `start` script)
- database - `db:deploy` (`prisma migrate deploy`) is the script for a deployed database. No migrations are committed yet, and `db:migrate` runs `prisma migrate dev`
- with `NODE_ENV=production` the API exits at startup unless `DATABASE_URL`, `JWT_SECRET` and `FIELD_ENCRYPTION_KEY` all pass the checks in `env.ts`
- set `CORS_ORIGIN` to the web app's origin - the default only lets `http://localhost:3000` in

## Optimizations Worth Doing Next (not done here)

- `apps/api/src/matching/service.ts` `recomputeAll()` - deletes every `Match` row, then calls `computeMatchesForAthlete()` per athlete. Each call re-reads the athlete, re-reads all brands and awaits one `upsert` per pair, so a full recompute is about A x (B + 2) sequential queries (13 x 11 for the seed data). Reading athletes and brands once, scoring in memory and writing with one `createMany` would make it 4 statements, because the table was just emptied and there is nothing to upsert against. The same goes for a form submit, where a new profile cannot have `Match` rows yet. Catch: `computeMatchesForAthlete()` is shared with `GET /matches/athlete/:id`, so it needs splitting, and two overlapping requests would need `skipDuplicates` to behave like the upsert does
- `apps/api/src/routes/search.ts` - loads up to 100 rows per type with no `orderBy`, then applies `q` in memory, so past 100 profiles the text query only sees the 100 rows PostgreSQL returned. `routes/athletes.ts` already pushes `q` into the `where` with `contains` and `mode: 'insensitive'`. Doing that here, with an order, lifts the cap and stops loading rows that get filtered out. Catch: the in-memory version also substring-matches tags ("fit" finds "fitness"), which Prisma's array filters cannot do, so results change unless a search column or raw SQL is added
- `apps/api/src/routes/dashboard.ts` `GET /athlete/:id` - for a non-admin the athlete row is fetched twice, once for the permission check and once for the reply, both with `include: { user: true }`. One query with a `select` of the profile columns is enough (2 queries -> 1, and a smaller reply). Catch: the reply loses `profile.user`. Nothing in `apps/web` reads it
- `apps/web/app/search/page.tsx` and both dashboard pages - each load awaits `healthCheck()` before the real call, and the result only picks an error hint. In live mode that is 2 sequential requests per search. The search box is also debounced twice (300 ms in `SearchBar`, 300 ms again in the page), so a query fires about 600 ms after the last keystroke. Running the health check only after a failure and keeping one debounce halves both. Catch: filter changes rely on the page-level debounce, so that is the one to keep
- two copies of the engine - `apps/api/src/matching/engine.ts` and `apps/web/lib/offline/engine.ts` hold the same rules, so a weight change has to be made twice and the tests only see one of them. One shared workspace package would fix that. Catch: the API builds as CommonJS and types the engine against Prisma's generated models, the web app is bundled with its own types, so the shared package needs plain types and its own build step
- `apps/web/lib/api.ts` auto mode - `apiFetch()` sets no timeout and `route()` does not remember a failure. With an API host that hangs instead of refusing, every call waits for the browser to give up before the offline fallback runs. A timeout on the request plus a per-session "API is down" flag would cap that. Catch: it changes when the client retries the live API, so it needs a deliberate retry rule

## Issues & Special Notes

- no login or register page yet - `lib/api.ts` has `login()`, `register()` and `getMe()`, and no page calls them. The live dashboard routes require a Bearer token, so in live mode a dashboard only loads once a JWT from `POST /api/auth/login` is placed in `localStorage` under `npc-auth-token` by hand
- live form submits need the optional fields filled in - both forms start `email`, `password` and the photo or logo URL as `""` and send them as they are, and the Zod schemas in `routes/forms.ts` reject an empty string for those fields (400). Offline mode does not check them
- offline mode has no auth - `store.ts` `login()` accepts any email and password, and a dashboard opens by id without a token, for example `/dashboard/athlete/cmqr7yqxu000br7ibhtb2f0p9` (the first athlete in `dataset.ts`)
- some numbers on screen are placeholders - the stat band values are constants in `StatBand.tsx`, "Featured Matches" pairs the first 3 athletes and brands by position with one fixed reason string, and the two sparklines on the athlete dashboard are drawn from `Math.random()`
- the setup defaults are for local use - `.env.example` has a placeholder `JWT_SECRET` and an all-zero `FIELD_ENCRYPTION_KEY`, and both pass `env.ts` (outside production a missing key also falls back to all zeros, with a warning). `db:seed` empties all six tables before it creates the demo logins, `ADMIN` included
- `Match` rows are written on a form submit, on `GET /matches/...` for a profile that has none, on `POST /matches/recompute` and by the seed. `PUT /athletes/:id` and `PUT /brands/:id` do not rescore
- Storybook has its config and three story files but no `@storybook/*` package in any `package.json` or the lockfile, and `next lint` has no ESLint to run, so both need installs first. `apps/web/scripts/shoot.mjs` has absolute paths from one machine in it, and `docs/screenshot.mjs` imports `@playwright/test`, which is not a dependency
- `docs/ARCHITECTURE.md` and `docs/STYLE_GUIDE.md` describe an earlier design in places (an axios client, a `/login` page, a dark-first palette). Where they differ, go by the code

## Before Opening a PR

```bash
npm run typecheck
npm run test --workspace=apps/api
npm run lint --workspace=apps/web
```

Then `npm run dev` and check the change in the browser.

- TypeScript is `strict` in both apps. Components are function components with hooks, styling is Tailwind utilities on the semantic tokens, formatting is Prettier with its defaults
- naming - camelCase for variables and functions, PascalCase for components and classes
- a new feature - an issue first, tests first, backend routes before frontend components, Storybook stories for new UI components
- update `CONTRACT.md` when a payload shape or a route changes, and this README when an endpoint or env var is added

## Collaboration

- **Sean:** To be added as collaborator (pending)
- **Main branch:** Protected, requires PR review (the default branch in this repo is `master`)
- **Feature branches:** Create from the default branch, name like `feat/athlete-dashboard`
- **Issues:** Use GitHub Issues for bugs, feature requests, documentation

## License

NextPlay Collective is built with love for student-athletes and the brands that believe in them.

**Questions?** Open an issue or reach out to the team.

## Requirements

- Node.js 20+ (`engines` in the root `package.json`) and npm with workspaces
- PostgreSQL for the live API (the schema uses PostgreSQL array columns). Not needed in offline mode
- no other services. Profile photos and logos in the seed data are hot-linked from `images.unsplash.com`

| Layer | Package | Version range |
|-------|---------|---------------|
| Web | `next`, `react` | `^15.1.6`, `^19.0.0` |
| Styling | `tailwindcss` | `^3.4.15` |
| Animation and icons | `framer-motion`, `lucide-react` | `^11.11.0`, `^0.456.0` |
| API | `express` (built as CommonJS) | `^4.21.2` |
| Database | `prisma`, `@prisma/client` | `^5.22.0` |
| Validation | `zod` (API only) | `^3.23.8` |
| Auth | `jsonwebtoken`, `bcryptjs` | `^9.0.2`, `^2.4.3` |
| Dev | `tsx`, `typescript` | `^4.19.2`, `^5.6.3` |

An MVP in two halves. Offline mode runs the whole UI - forms, search and dashboards - on the embedded seed data. The live API has the routes, auth, encryption and matching in place, and the web app does not have a login screen for it yet.
