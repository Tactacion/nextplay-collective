# NextPlay Collective

**NextPlay Collective** is a rule-based NIL (Name, Image, Likeness) matchmaking platform that connects college and early-career athletes with brands for authentic, values-aligned partnerships. No machine learning—matching is transparent, weighted, and explainable.

> **Mission:** Empower athletes to monetize their influence on their own terms, and help brands discover genuine voices who embody their values. We believe the best partnerships are built on alignment, not algorithms.

## Features

### For Athletes
- **Find Your Match** — Discover brands seeking partners in your sport, geography, and audience
- **Transparent Scoring** — See exactly why you matched with a brand (plain-language explanation)
- **Smart Filters** — Search by sport, location, audience fit, budget, and shared values
- **Dashboard** — Manage your profile, view top matches, track campaigns
- **Demographics (Optional)** — Share gender identity, race, ethnicity with explicit consent; data encrypted at rest

### For Brands
- **Start Scouting** — Search athletes by sport, follower count, engagement rate, geography
- **Authentic Fits** — Filter by shared values, target audience overlap, and budget alignment
- **Campaign Hub** — Create and manage multiple campaigns, assign matched athletes
- **Smart Recommendations** — See top athletes ranked by algorithmic transparency (no ML black box)
- **GDPR-Ready** — Privacy-first architecture with role-based access control

### For Admins
- **User Management** — Approve/manage athlete and brand profiles
- **Match Engine** — Recompute all matches on-demand, adjust weights if needed
- **Analytics** — Monitor platform health, track successful partnerships
- **Audit Trail** — Full data provenance and user activity logs

## MVP Feature Map

| Feature | Status | Frontend | Backend |
|---------|--------|----------|---------|
| User registration (Athlete/Brand) | ✅ | `/join/athlete`, `/join/brand` | POST `/api/auth/register` |
| Email/password login | ✅ | `/login` (via Navbar) | POST `/api/auth/login` |
| Athlete profile form | ✅ | POST `/api/forms/athlete` | Form endpoint + auto-match |
| Brand profile form | ✅ | POST `/api/forms/brand` | Form endpoint + auto-match |
| Athlete dashboard | ✅ | `/dashboard/athlete/[id]` | GET `/api/dashboard/athlete/:id` |
| Brand dashboard | ✅ | `/dashboard/brand/[id]` | GET `/api/dashboard/brand/:id` |
| Search (athlete/brand) | ✅ | `/search` | GET `/api/search` |
| Match scoring & explanation | ✅ | MatchCard component | GET `/api/matches/athlete/:id` |
| Campaign management (brand) | ✅ | `/campaigns` | POST/PUT `/api/campaigns` |
| Encrypted demographics | ✅ | Demographics section | AES-256-GCM backend |
| Privacy disclaimer & GDPR consent | ✅ | About page + forms | Backend consent tracking |
| Dark/light theme toggle | ✅ | ThemeToggle (Navbar) | localStorage persistence |

## Monorepo Layout

```
nextplay-collective/
├── README.md (this file)
├── CONTRACT.md (data model, API shapes, design tokens—single source of truth)
├── package.json (root workspace config)
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.mjs
│
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── index.ts (Express server entry)
│   │   │   ├── env.ts (env validation)
│   │   │   ├── db.ts (Prisma client)
│   │   │   ├── crypto.ts (AES-256-GCM encryption)
│   │   │   ├── types.ts (shared TypeScript types)
│   │   │   ├── auth/ (JWT, password hashing, middleware)
│   │   │   ├── lib/ (error handling, validation)
│   │   │   ├── routes/ (Express endpoints)
│   │   │   └── matching/ (scoring engine, unit tests)
│   │   ├── prisma/
│   │   │   ├── schema.prisma (data model)
│   │   │   └── seed.ts (demo data)
│   │   └── package.json
│   │
│   └── web/
│       ├── app/
│       │   ├── layout.tsx (root layout, fonts)
│       │   ├── globals.css (design tokens, component layer)
│       │   ├── page.tsx (home landing)
│       │   ├── about/page.tsx (mission + privacy)
│       │   ├── join/athlete/page.tsx (athlete onboarding)
│       │   ├── join/brand/page.tsx (brand onboarding)
│       │   ├── dashboard/athlete/[id]/page.tsx
│       │   ├── dashboard/brand/[id]/page.tsx
│       │   ├── search/page.tsx
│       │   └── login/page.tsx (optional, auth handled in Navbar)
│       ├── components/
│       │   ├── ui/ (Button, Input, Card, Tag, MultiSelect, Tooltip, ThemeToggle, Logo, SportIcon)
│       │   ├── layout/ (Navbar, Footer)
│       │   ├── home/ (landing page sections)
│       │   ├── forms/ (athlete & brand form components)
│       │   ├── match/ (MatchCard, MatchList)
│       │   ├── dashboard/ (profile, analytics, campaign tiles)
│       │   └── search/ (filters, results grid)
│       ├── lib/
│       │   ├── api.ts (axios wrapper, auth header)
│       │   ├── types.ts (frontend types, mirrors backend)
│       │   ├── theme.tsx (dark/light mode context)
│       │   └── utils.ts (cn, formatting, validation)
│       ├── .storybook/ (Storybook 8 config)
│       ├── tailwind.config.ts
│       └── package.json
│
└── docs/
    ├── STYLE_GUIDE.md (Jersey palette, type scale, component inventory)
    ├── ARCHITECTURE.md (system diagram, data flow, security model)
    ├── screenshot.mjs (Playwright script for automated screenshots)
    └── screenshots/ (output directory for UI snapshots)
```

## Tech Stack

| Layer | Tech | Version | Notes |
|-------|------|---------|-------|
| **Frontend Framework** | Next.js (App Router) | 15 | React 19, SSR-ready |
| **Styling** | Tailwind CSS | 3.4 | CSS custom properties (dark mode) |
| **Component Lib** | Headless (custom) | — | framer-motion, lucide-react, Tooltip, MultiSelect |
| **Form Validation** | Zod | latest | schema-driven, inline errors |
| **Backend Framework** | Express | 4 | Node 20+, CommonJS |
| **Database** | PostgreSQL | 14+ | via Prisma ORM |
| **Auth** | JWT (jsonwebtoken) | latest | Bearer token, role-based middleware |
| **Crypto** | crypto (Node native) | — | AES-256-GCM for demographics |
| **Dev Tools** | tsx, tsc, vitest | latest | TypeScript dev/build |
| **UI Testing** | Storybook | 8 | CSF3 format, Next.js addon |
| **Screenshots** | Playwright | latest | Optional, guarded install check |

## Offline Mode (no backend required)

NextPlay Collective ships an **offline mode** so the entire app runs client-side
with **no Express server and no PostgreSQL** — ideal for a zero-config static deploy
on Vercel/Netlify or a quick demo. It uses an embedded snapshot of the seed data
(`apps/web/lib/offline/dataset.ts`) plus a faithful client-side port of the matching
engine (`apps/web/lib/offline/engine.ts`), so matches and "why this matched"
explanations are computed in the browser. New form submissions are matched live and
persisted to `localStorage`.

Controlled by `NEXT_PUBLIC_OFFLINE` (in `apps/web/.env.local` or your host's env):

| Value | Behavior |
|-------|----------|
| `"true"` (default) | **Fully offline** — embedded dataset + client matching engine. No network calls. |
| `"false"` | **Live API only** — talks to the Express backend at `NEXT_PUBLIC_API_URL`. |
| unset | **Auto** — try the live API, fall back to offline on a network error. |

To run offline (no DB, no API needed):
```bash
npm install
echo 'NEXT_PUBLIC_OFFLINE="true"' > apps/web/.env.local
npm run dev:web        # → http://localhost:3000
```
Demo logins still work offline (`athlete@demo.com` / `brand@demo.com`, any password).
For the full live backend instead, set `NEXT_PUBLIC_OFFLINE="false"` and follow **Local Setup** below.

## Local Setup

### Prerequisites
- **Node.js 20+** (check with `node --version`)
- **npm 10+** (comes with Node)
- **PostgreSQL 14+** (running locally or via Docker)
  - **macOS:** `brew install postgresql@14` then `brew services start postgresql@14`
  - **Docker:** `docker run -d -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:14`
  - **Verify:** `psql -U postgres -c "SELECT 1"`

### Step-by-Step

1. **Clone the repo**
   ```bash
   cd /path/to/nextplay-collective
   ```

2. **Copy environment files**
   ```bash
   cp .env.example apps/api/.env
   cp .env.example apps/web/.env.local
   ```

3. **Edit `apps/api/.env`** with your local database URL:
   ```
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nextplay_dev"
   JWT_SECRET="your-secret-key-min-32-chars"
   NODE_ENV="development"
   NEXT_PUBLIC_API_URL="http://localhost:4000"
   ```

4. **Edit `apps/web/.env.local`** (or use defaults):
   ```
   NEXT_PUBLIC_API_URL="http://localhost:4000"
   ```

5. **Install dependencies**
   ```bash
   npm install
   ```

6. **Create and migrate the database**
   ```bash
   npm run db:generate   # Prisma codegen
   npm run db:migrate    # Run migrations (creates schema)
   npm run db:seed       # Seed demo data
   ```

7. **Start the dev server**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:3000
   - Backend: http://localhost:4000

### Demo Accounts

Use these credentials after seeding:

| Role | Email | Password | What to Do |
|------|-------|----------|-----------|
| **Athlete** | `athlete@demo.com` | `password123` | Log in, view dashboard at `/dashboard/athlete/[id]`, search brands |
| **Brand** | `brand@demo.com` | `password123` | Log in, view dashboard at `/dashboard/brand/[id]`, manage campaigns |
| **Admin** | `admin@demo.com` | `password123` | Log in, access admin panel (TBD), recompute matches |

## API Endpoint Reference

All endpoints are under `/api`. Bearer token required for authenticated routes.

### Authentication
| Method | Endpoint | Body | Response | Auth? |
|--------|----------|------|----------|-------|
| POST | `/auth/register` | `{ email, password, role }` | `{ token, user }` | ❌ |
| POST | `/auth/login` | `{ email, password }` | `{ token, user }` | ❌ |
| GET | `/auth/me` | — | `{ user, profile }` | ✅ |

### Interest Forms (creates profile ± account)
| Method | Endpoint | Body | Response | Auth? |
|--------|----------|------|----------|-------|
| POST | `/forms/athlete` | `AthleteForm` | `{ athlete, matches }` | ❌ |
| POST | `/forms/brand` | `BrandForm` | `{ brand, matches }` | ❌ |

### Athletes
| Method | Endpoint | Query | Response | Auth? |
|--------|----------|-------|----------|-------|
| GET | `/athletes` | `sport, geo, audienceMin, budgetMin, values, q, take, skip` | `{ items, total }` | ❌ |
| GET | `/athletes/:id` | — | `{ name, sports, followers, … }` (no demographics) | ❌ |
| PUT | `/athletes/:id` | — | `{ athlete }` | ✅ owner/ADMIN |

### Brands
| Method | Endpoint | Query | Response | Auth? |
|--------|----------|-------|----------|-------|
| GET | `/brands` | `geo, values, budgetMin, q, take, skip` | `{ items, total }` | ❌ |
| GET | `/brands/:id` | — | `{ name, industry, … }` | ❌ |
| PUT | `/brands/:id` | — | `{ brand }` | ✅ owner/ADMIN |

### Matches
| Method | Endpoint | Query | Response | Auth? |
|--------|----------|-------|----------|-------|
| GET | `/matches/athlete/:athleteId` | — | `{ items: MatchView[] }` | ❌ |
| GET | `/matches/brand/:brandId` | — | `{ items: MatchView[] }` | ❌ |
| POST | `/matches/recompute` | — | `{ count }` | ✅ ADMIN |

### Search
| Method | Endpoint | Query | Response | Auth? |
|--------|----------|-------|----------|-------|
| GET | `/search` | `q, type, sport, geo, audienceMin, budgetMin, budgetMax, values` | `{ athletes, brands }` | ❌ |

### Campaigns
| Method | Endpoint | Query/Body | Response | Auth? |
|--------|----------|-----------|----------|-------|
| GET | `/campaigns` | `?brandId=` | `{ items }` | ✅ BRAND |
| POST | `/campaigns` | `{ name, brandId, … }` | `{ campaign }` | ✅ BRAND |
| PUT | `/campaigns/:id` | `{ name, status, … }` | `{ campaign }` | ✅ BRAND owner |

### Dashboards
| Method | Endpoint | Response | Auth? |
|--------|----------|----------|-------|
| GET | `/dashboard/athlete/:id` | `{ profile, matches, analytics, submissions }` | ✅ owner/ADMIN |
| GET | `/dashboard/brand/:id` | `{ profile, matches, campaigns }` | ✅ owner/ADMIN |

### Health
| Method | Endpoint | Response |
|--------|----------|----------|
| GET | `/health` | `{ ok: true }` |

## Matching Engine Explained

The engine is **rule-based, transparent, and explainable**. No ML.

### How It Works

1. **Six weighted criteria** (see table below) are scored independently (0–100 each)
2. **Weighted sum** produces a final score (0–100)
3. **Top-scoring athletes/brands** are returned to users
4. **Explanation text** tells the user *why* they matched (e.g., "Strong fit — you both target Gen-Z fitness fans in the Midwest and share a focus on community & wellness")

### Scoring Weights

| Criterion | Weight | Scoring Logic |
|-----------|--------|---------------|
| **audienceFit** | 30% | Overlap of target audience tags (Jaccard × 100), nudged by athlete's self-rated fit (0–100) |
| **sport** | 25% | Does the brand's interest areas mention the athlete's sport(s)? Overlap × 100, else partial credit |
| **geography** | 15% | Overlap of geographic focus (case-insensitive); "national"/"online"/empty brand = wildcard (70) |
| **values** | 15% | Jaccard overlap of values arrays × 100 (e.g., "sustainability", "diversity") |
| **budget** | 10% | Do budget ranges overlap? Overlap = 100, adjacent = 60, none = 20; income tier considered |
| **opportunity** | 5% | Overlap of opportunity types (e.g., "social post", "ambassador") × 100 |

### Example Calculation

**Athlete:** Gen-Z fitness influencer in the Midwest, 50k followers, values "sustainability" + "community"
**Brand:** Outdoor apparel, targets Gen-Z in the Midwest, values "sustainability" + "local"

```
audienceFit: 95 (near-perfect overlap)   × 0.30 = 28.5
sport:       80 (outdoor is adjacent)    × 0.25 = 20.0
geography:   100 (exact match)           × 0.15 = 15.0
values:      80 (1 of 2 overlap)         × 0.15 = 12.0
budget:      70 (ranges close)           × 0.10 = 7.0
opportunity: 75 (some overlap)           × 0.05 = 3.75
────────────────────────────────────────────────────
Total Score: 86 ← Shown to user as "86/100" match
```

Explanation: *"Strong fit — you both target Gen-Z outdoor enthusiasts in the Midwest and share a focus on sustainability."*

### Code Location
See `apps/api/src/matching/engine.ts` for the implementation. Functions are pure, unit-testable, and fully typed.

## Deployment

### Frontend (Next.js) → Vercel
1. Push code to GitHub
2. Connect repo to Vercel in Dashboard
3. Set `NEXT_PUBLIC_API_URL` to your backend URL (e.g., `https://api.nextplay.fly.dev`)
4. Deploy

### Backend (Express) → Render / Railway / Fly.io

#### Render
1. Create a new Web Service
2. Connect your GitHub repo
3. Set build command: `npm run build`
4. Set start command: `npm run start`
5. Add environment variables:
   - `DATABASE_URL` → Render Postgres database connection string
   - `JWT_SECRET` → Secure random string (≥32 chars)
   - `NODE_ENV` → `production`
6. Deploy

#### Railway
1. Create new project, link GitHub repo
2. Add Postgres plugin (auto-generates DATABASE_URL)
3. Set environment variables (JWT_SECRET, NODE_ENV)
4. Deploy

#### Fly.io
1. `flyctl launch` in the `apps/api` directory
2. Create Postgres database: `flyctl postgres create`
3. Set environment variables, deploy, and run migrations:
   ```bash
   flyctl secrets set JWT_SECRET="..." NODE_ENV="production"
   flyctl scale count 2  # or more
   flyctl ssh console
   npm run db:migrate    # Run migrations in the Fly machine
   ```

### Environment Variables (Production)

| Variable | Backend | Frontend | Notes |
|----------|---------|----------|-------|
| `DATABASE_URL` | ✅ | ❌ | Postgres connection string (keep secret) |
| `JWT_SECRET` | ✅ | ❌ | Min 32 chars, random string |
| `NODE_ENV` | ✅ | ❌ | `"production"` in deployed environment |
| `NEXT_PUBLIC_API_URL` | ❌ | ✅ | Backend URL (e.g., `https://api.nextplay.fly.dev`) |

## Privacy & Security

### Data Protection
- **Sensitive demographics** (gender identity, race, ethnicity) are **AES-256-GCM encrypted** at rest
- Only visible to the owning athlete on their dashboard
- Never returned by list/search endpoints
- Encrypted columns: `genderIdentityEnc`, `raceEnc`, `ethnicityEnc` in the database

### Privacy Compliance
- **DoIT Review:** This platform is undergoing a privacy and cybersecurity review coordinated with the Division of Information Technology (DoIT). Sensitive personal information is encrypted at rest, access is role-restricted, and demographic data is collected only with explicit, revocable consent.
- **GDPR-Style Consent:** Users must opt in before sharing demographics. Consent is tracked in `demographicsConsent` field and can be revoked at any time.
- **CCPA/State Privacy:** Similar principles apply; user data can be exported or deleted on request.

### Role-Based Access Control (RBAC)
- **ATHLETE:** Can view own profile, dashboard, and top matches
- **BRAND:** Can view own profile, manage campaigns, view matched athletes
- **ADMIN:** Can view all profiles, recompute matches, manage users
- Middleware enforces permissions on all protected endpoints

### Authentication & Sessions
- **JWT tokens** expire in 24 hours (configurable)
- No session storage; stateless REST API
- Passwords hashed with `bcryptjs` (10 salt rounds)

## Accessibility & Theming

### Dark/Light Mode
- Default theme is **dark** (CSS custom properties in `:root` and `.dark`)
- Toggle in Navbar switches `dark` class on `<html>`
- Persisted to localStorage for next visit
- All colors pass **WCAG AA contrast** in both modes

### Accessibility (WCAG AA)
- Semantic HTML (`<button>`, `<label>`, `<form>`)
- All interactive elements keyboard-navigable (Tab key)
- Focus rings visible (blue outline, offset)
- Form inputs labeled, error messages associated with `aria-describedby`
- Headings semantic (h1 → h6), proper nesting
- Color contrast tested (Lighthouse, axe)
- Motion respects `prefers-reduced-motion` (CSS `@media`)

### Typography & Spacing
- **Display font:** Archivo (loaded via `next/font/google`), uppercase, heavy weight, condensed
- **Body font:** Inter (system-ui fallback)
- **Type scale:** 14px (small), 16px (body), 18px (lead), 24px (medium), 32px (large), 48px (title), 72px (hero)
- **Spacing:** 4px base unit (px-1, px-2, …, px-12)
- **Radius:** 8px (default), 12px (panels, cards), 20px (xl2)

## Scripts Reference

All scripts run from the **root**:

```bash
# Development
npm run dev               # Start both frontend (3000) and backend (4000)
npm run dev:web          # Frontend only
npm run dev:api          # Backend only

# Database
npm run db:generate      # Regenerate Prisma client
npm run db:migrate       # Run pending migrations
npm run db:migrate:dev   # Reset dev DB (! destructive)
npm run db:seed          # Seed demo data
npm run db:studio        # Open Prisma Studio (GUI)

# Building
npm run build            # Build both apps
npm run build:api        # Build backend (tsc → dist/)
npm run build:web        # Build frontend (next build)

# Testing & Code Quality
npm run test             # Run all tests (api + web)
npm run test:api         # Unit tests (vitest) + matching engine
npm run lint             # ESLint both apps
npm run type-check       # TypeScript (tsc --noEmit)

# Storybook (optional)
npm run storybook        # Start Storybook at port 6006
npm run storybook:build  # Build static Storybook site

# Screenshots (optional)
npm run screenshots      # Playwright: capture UI screenshots in light + dark
```

## UI/UX Walkthrough

### Landing Page (`/`)
- Hero section with CTA buttons: **"Find Your Match"** (athletes) and **"Start Scouting"** (brands)
- Stats carousel (e.g., "10+ verified athletes", "5+ successful partnerships")
- How-it-works section (3 steps: create profile, match engine, connect)
- Testimonials or success stories
- Call-to-action footer ("Get Started")

### About Page (`/about`)
- Mission statement: "Empower athletes to monetize their influence on their own terms…"
- How the matching engine works (rules-based, transparent)
- Privacy & security section with **DoIT disclaimer**
- Team/contact info
- FAQ (optional)

### Join Athlete (`/join/athlete`)
- Multi-step form:
  1. **Basic Info:** Name, email, photo, bio, school
  2. **Athletics:** Sports (multi-select), degrees, geographic focus
  3. **Audience:** Target audience tags, follower count, engagement rate
  4. **Partnerships:** Desired contract types, opportunity types
  5. **Values & Demographics:** Shared values, optional demographics with consent checkbox
  6. **Budget:** Min/max desired deal value
- Form fields validated in real-time (Zod schemas)
- Success page shows top 3 matched brands
- Optional: Create account on completion (or log in if returning)

### Join Brand (`/join/brand`)
- Multi-step form:
  1. **Basic Info:** Name, email, logo, industry, campaign goal
  2. **Audience:** Target audience tags
  3. **Partnerships:** Interest areas (sports/verticals), contract types, opportunity types
  4. **Geography:** Geographic focus
  5. **Values & Budget:** Shared values, budget min/max
- Success page shows top matched athletes
- Optional: Create account

### Athlete Dashboard (`/dashboard/athlete/[id]`)
- **Header:** Profile photo, name, sports, follower count, engagement rate
- **Tabs/Sections:**
  - **Top Matches:** Cards showing matched brands, ordered by score, with "why this matched" explanation
  - **Search:** Global search filter (sport, geo, values, budget) to discover more brands
  - **Profile:** Edit name, photo, sports, values, budget range
  - **Account:** Change password, email, delete account

### Brand Dashboard (`/dashboard/brand/[id]`)
- **Header:** Logo, name, industry, campaign goal
- **Tabs/Sections:**
  - **Top Matches:** Cards showing matched athletes, ordered by score
  - **Search:** Discover athletes by sport, follower count, engagement, geography
  - **Campaigns:** List of past/active campaigns, ability to create new, assign athletes
  - **Profile:** Edit brand info, values, budget range

### Search Page (`/search`)
- **Unified Search:** Single input box + filters (type: athlete/brand, sport, geo, values, budget min/max)
- **Results Grid:** Responsive 2–3 column layout
- **Cards:** Athlete/brand thumbnail + stats + "View Profile" link
- **Filtering:** Faceted search (checkboxes for values, sports; sliders for budget/followers)
- **Pagination:** Lazy-load or button "Load More"

### Match Card Component
- **Front (default):** Photo/logo, name, stats (followers/engagement for athletes, industry for brands)
- **Back (on flip):** Full "why this matched" explanation, score breakdown (audienceFit, sport, geo, values, budget, opportunity)
- **Interaction:** Hover/tap to flip (uses framer-motion + 3D transform)
- **CTA:** Button to view full profile

## Storybook & Component Library

### Running Storybook
```bash
npm run storybook
```
Opens at http://localhost:6006

### Key Stories
- **Button.stories.tsx:** Variants (primary, secondary, size, disabled, loading)
- **Input.stories.tsx:** Text input, number, textarea, with validation states
- **Tag.stories.tsx:** Static tag, dismissible tag, variants (blaze, volt, azure, gold)
- **MultiSelect.stories.tsx:** Multi-select with search, creatable items
- **MatchCard.stories.tsx:** Front/back flip, sample MatchView data, "why this matched" explanation
- **Navbar.stories.tsx:** With/without auth, theme toggle
- **Footer.stories.tsx:** Links, privacy notice

### Component Inventory
See `docs/STYLE_GUIDE.md` for full component list with design tokens and usage guidelines.

## Screenshots & Documentation

### Automated Screenshots
```bash
npm run screenshots
```
Generates PNG files in `docs/screenshots/` for light + dark modes across key routes:
- `/` (home)
- `/about` (mission + privacy)
- `/join/athlete` (form)
- `/join/brand` (form)
- `/search` (unified search)

See `docs/screenshot.mjs` for the Playwright script.

### Style Guide
See `docs/STYLE_GUIDE.md` for:
- **Jersey Palette:** Full color tokens with hex codes (light + dark)
- **Exportable CSS:** `:root` block for copy-paste into projects
- **Type Scale:** Font sizes, weights, line heights
- **Component Inventory:** All UI components with usage notes
- **Motion Guidelines:** Easing, duration, reduced-motion
- **Accessibility:** AA contrast, keyboard nav, focus states

### Architecture
See `docs/ARCHITECTURE.md` for:
- System overview diagram (ASCII)
- Data model summary
- Request flow (form → API → matching engine → Match table → dashboard)
- Security model & RBAC
- Folder map

## Contributing

### Code Style
- **TypeScript:** Strict mode enabled
- **React:** Functional components, hooks
- **CSS:** Tailwind utilities + semantic tokens (ink, surface, blaze, volt, azure, gold)
- **Naming:** camelCase for variables/functions, PascalCase for components/classes
- **Formatting:** Prettier (opinionated, no config)

### Before Opening a PR
1. Run tests: `npm run test`
2. Type-check: `npm run type-check`
3. Lint: `npm run lint`
4. Test locally: `npm run dev` and verify in browser

### Adding a New Feature
1. Create a task/issue describing the feature
2. Write tests first (TDD)
3. Implement the feature (backend routes, then frontend components)
4. Update `CONTRACT.md` if shapes/routes change
5. Add Storybook stories for new UI components
6. Update `README.md` if adding endpoints or env vars

## Collaboration

- **Sean:** To be added as collaborator (pending)
- **Main branch:** Protected, requires PR review
- **Feature branches:** Create from `main`, name like `feat/athlete-dashboard`
- **Issues:** Use GitHub Issues for bugs, feature requests, documentation

## License

NextPlay Collective is built with ❤️ for student-athletes and the brands that believe in them.

---

**Questions?** Open an issue or reach out to the team.
