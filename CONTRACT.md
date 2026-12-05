# NextPlay Collective — Build Contract (single source of truth)

Every agent building this repo MUST conform to the names, paths, shapes, and tokens
below. Do not invent alternative field names, routes, or colors.

NextPlay Collective is a **rule-based NIL matchmaking platform** connecting college/early-career
**athletes** with **brands** for authentic partnerships. No ML — matching is transparent and
weighted, and every match ships a plain-language "why this matched" sentence to build trust.

---

## 1. Tech stack & versions (pinned)

- **Monorepo**: npm workspaces → `apps/api`, `apps/web`.
- **Backend** (`apps/api`): Node 20+, **Express 4**, **Prisma 5** + **PostgreSQL**, TypeScript
  (**CommonJS** — `tsconfig` module=CommonJS; use plain extensionless relative imports like
  `import { prisma } from "./db"`, NOT `.js` extensions, NOT ESM). `tsx` for dev/seed/tests,
  `jsonwebtoken`, `bcryptjs`, `cors`, `zod`, `dotenv`. Build with `tsc` → `dist/`.
- **Frontend** (`apps/web`): **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS 3.4**,
  **framer-motion 11** (animations), **lucide-react** (icons), `clsx`. TypeScript.
- Backend runs on `http://localhost:4000`, frontend on `http://localhost:3000`.
- Frontend talks to backend via `process.env.NEXT_PUBLIC_API_URL` (default `http://localhost:4000`).

## 2. Data model

The Prisma schema is authoritative: `apps/api/prisma/schema.prisma`. Key models:
`User`, `AthleteProfile`, `BrandProfile`, `Match`, `Campaign`, `InterestSubmission`.

Enums: `Role(ATHLETE|BRAND|ADMIN)`, `IncomeRange`, `ContractType`, `OpportunityType`, `CampaignStatus`.
See schema for exact enum values — use them verbatim in seed data, API, and frontend selects.

Sensitive demographics (`genderIdentity`, `race`, `ethnicity`) are **optional**, gated behind
`demographicsConsent`, and stored as **AES-256-GCM ciphertext** (`*Enc` columns). They are NEVER
returned by list/search endpoints and only returned to the owning athlete on their own dashboard.

## 3. REST API (Express, all under `/api`)

Auth uses a Bearer JWT (`Authorization: Bearer <token>`). RBAC enforced by middleware.

### Auth
- `POST /api/auth/register` → body `{ email, password, role: "ATHLETE"|"BRAND" }` → `{ token, user }`
- `POST /api/auth/login` → body `{ email, password }` → `{ token, user }`
- `GET  /api/auth/me` (auth) → `{ user, profile }`

### Interest forms (public — create profile + optional account)
- `POST /api/forms/athlete` → AthleteForm payload (see §5) → `{ athlete, matches }` (auto-computes matches)
- `POST /api/forms/brand`   → BrandForm payload   → `{ brand, matches }`

### Athletes
- `GET  /api/athletes` → query: `sport, geo, audienceMin, budgetMin, values, q, take, skip` → `{ items, total }`
- `GET  /api/athletes/:id` → full public athlete (no sensitive demographics)
- `PUT  /api/athletes/:id` (auth, owner or ADMIN)

### Brands
- `GET  /api/brands` → query: `geo, values, budgetMin, q, take, skip` → `{ items, total }`
- `GET  /api/brands/:id`
- `PUT  /api/brands/:id` (auth, owner or ADMIN)

### Matches
- `GET  /api/matches/athlete/:athleteId` → `{ items: MatchView[] }` (top matches, score desc)
- `GET  /api/matches/brand/:brandId` → `{ items: MatchView[] }`
- `POST /api/matches/recompute` (auth ADMIN) → recompute all matches → `{ count }`

### Search (global)
- `GET /api/search` → query: `q, type ("athlete"|"brand"|"all"), sport, geo, audienceMin, budgetMin, budgetMax, values`
  → `{ athletes: [...], brands: [...] }`

### Campaigns (brand)
- `GET  /api/campaigns?brandId=` (auth) → `{ items }`
- `POST /api/campaigns` (auth BRAND) → `{ campaign }`
- `PUT  /api/campaigns/:id` (auth BRAND owner) → `{ campaign }`

### Dashboards (aggregate)
- `GET /api/dashboard/athlete/:id` (auth owner/ADMIN) → `{ profile, matches, analytics, submissions }`
- `GET /api/dashboard/brand/:id` (auth owner/ADMIN) → `{ profile, matches, campaigns }`

### Health
- `GET /api/health` → `{ ok: true }`

**Error shape (all endpoints):** `{ error: { code: string, message: string, details?: any } }`, with
appropriate HTTP status (400 validation, 401 unauthenticated, 403 forbidden, 404 not found).

**MatchView shape (what the frontend renders):**
```ts
type MatchView = {
  id: string;
  score: number;            // 0-100
  explanation: string;      // "why this matched" sentence
  breakdown: {              // per-criterion 0-100 sub-scores
    audienceFit: number; sport: number; geography: number;
    values: number; budget: number; opportunity: number;
  };
  athlete?: { id, name, photoUrl, sports, followers, engagementRate, geographicFocus, values };
  brand?:   { id, name, logoUrl, industry, geographicFocus, values, budgetMin, budgetMax };
};
```

## 4. Matching engine (rule-based, weighted)

Files: `apps/api/src/matching/engine.ts` and `apps/web/lib/offline/engine.ts`. Pure functions, fully unit-testable, **no ML**.
Compute six sub-scores (each 0-100), combine with these weights (sum = 1.0), in this priority order:

| Criterion       | Weight | How scored (0-100) |
|-----------------|--------|--------------------|
| audienceFit     | 0.30   | overlap of athlete.targetAudience ∩ brand.targetAudience (Jaccard ×100), nudged by athlete.audienceFit |
| sport           | 0.25   | does brand.interestAreas/values reference the athlete's sport(s)? overlap ×100, else partial |
| geography       | 0.15   | overlap of geographicFocus tags (case-insensitive). "national"/"online"/empty brand = wildcard 70 |
| values          | 0.15   | Jaccard overlap of values arrays ×100 |
| budget          | 0.10   | complete overlapping ranges=100; incomplete but potentially compatible=50; invalid or disjoint=0 (ineligible) |
| opportunity     | 0.05   | overlap of opportunityTypes / contractTypes ×100 |

`score = round(Σ weightᵢ · subᵢ)` for eligible pairs; otherwise `score = 0`. Explicit zero is a valid dollar amount. Null or omitted endpoints are treated as unbounded for eligibility, not as confirmed budget compatibility. Export `scoreMatch(athlete, brand) → { score, breakdown }`
and `explainMatch(athlete, brand, breakdown) → string`. The explanation names the 1–2 top-contributing
criteria in plain language, e.g.:
> "Strong fit — you both target Gen-Z fitness fans in the Midwest and share a focus on community & wellness."

Form submissions and administrative recomputation persist eligible matches to the `Match` table (upsert on `[athleteId, brandId]`). Read endpoints and dashboards compute current recommendations without writing matches; budget-incompatible candidates are filtered in the database and checked again by the engine. Missing bounds remain eligible but explanations identify budget compatibility as unconfirmed. Only scores ≥ 1 are returned.

## 5. Interest-form payloads (frontend → `/api/forms/*`)

```ts
type AthleteForm = {
  name: string; email?: string; password?: string;   // password optional -> creates account
  photoUrl?: string; bio?: string; school?: string;
  sports: string[];            // multi-select, required (>=1)
  degrees: string[];           // multi-entry
  values: string[];
  geographicFocus: string[];   // free-text tags
  targetAudience: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  audienceFit: number;         // 0-100
  followers: number;
  engagementRate: number;
  incomeRange?: IncomeRange;
  budgetMin?: number; budgetMax?: number;
  // optional demographics (only sent if user consents)
  demographicsConsent: boolean;
  genderIdentity?: string; race?: string; ethnicity?: string;
};

type BrandForm = {
  name: string; email?: string; password?: string;
  logoUrl?: string; description?: string; industry?: string; campaignGoal?: string;
  targetAudience: string[];
  geographicFocus: string[];   // free-text / tags
  interestAreas: string[];     // tags
  interestFreeText?: string;
  values: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  budgetMin?: number; budgetMax?: number;
};
```

Validate with `zod` on the backend; show inline validation + tooltips + progressive disclosure on the frontend.

## 6. Design system — NEO-BRUTALIST "Jersey" theme (Tailwind tokens are LOCKED)

**Aesthetic = neo-brutalism** (think neobrutalism.dev / the brutalist shadcn variant). NON-NEGOTIABLE:
- **NO gradients anywhere.** Flat, solid color fills only. No glows, no soft blurred shadows, no glassmorphism.
- **Thick borders**: `border-[3px] border-line` (or `border-2`) on every card, button, input, chip.
- **HARD offset shadows** (no blur): use `shadow-brut` / `shadow-brut-lg` / `shadow-brut-sm` tokens (e.g. `4px 4px 0 0` in the line color). Hover = lift + bigger shadow; active = sink (use the `.brut-hover` utility).
- **Square corners** (`rounded-brut` ≈ 3px). Heavy display type, big and uppercase. Bold flat color blocks (blaze/volt/azure/gold) used as backgrounds with high-contrast text (black text on volt/blaze/gold; cream/white on azure).
- Allowed texture: `bg-stripes` hazard stripes and `bg-grid-faint` structural grid (lines, not color gradients). Slight element rotations & "sticker" labels are encouraged. Default theme is **LIGHT (paper)**; `.dark` flips to dark paper. Keep the dark-mode toggle.

`apps/web/tailwind.config.ts` and `apps/web/app/globals.css` are provided by the foundation.
Use ONLY these semantic Tailwind color tokens (CSS-variable backed, dark-mode aware):

- `ink`        — deep base background (near-black, navy-tinted)
- `surface`    — raised panel background
- `surface-2`  — higher elevation / hover
- `line`       — hairline borders
- `chalk`      — primary text (off-white)
- `chalk-dim`  — secondary text
- `blaze`      — PRIMARY accent (jersey orange-red) — CTAs, active states
- `volt`       — secondary accent (volt/lime) — highlights, success, stats
- `azure`      — tertiary accent (electric blue) — links, info
- `gold`       — award/top-match accent

Typography: display font `font-display` (Archivo, heavy/condensed, uppercase tracking for headlines),
body font `font-sans` (Inter). Fonts loaded via `next/font/google` in `app/layout.tsx`.

**Brand/UX rules baked into copy (from stakeholder action items):**
- There is **NO "Join Collective" button** anywhere. Primary CTA wording: **"Find Your Match"**
  (athletes) and **"Start Scouting"** (brands), plus **"Get Started"**.
- Never use the phrase **"smaller market"** or "small market". Frame it as **"authentic partnership"**
  and reaching **engaged, values-aligned audiences**.
- About page copy is "approved with Singari" tone: mission-driven, trust-first.
- Embed a **DoIT privacy & cybersecurity disclaimer** + GDPR-style consent language (see §7).

**Micro-interactions (framer-motion):** button hover (scale/glow), form-field focus (animated ring/label
lift), and **match-card flip** (front = photo+stats, back = full "why this matched"). Animated SVG sport
icons. Respect `prefers-reduced-motion`.

**Accessibility:** WCAG AA contrast, semantic HTML, labelled inputs, focus-visible rings, keyboard nav,
`aria-*` on interactive widgets. **Mobile-first** responsive grids. Dark-mode toggle with smooth transition
(class strategy: `dark` on `<html>`, persisted to localStorage; default = dark).

## 7. Privacy & security copy (must appear on About + forms)

- **DoIT disclaimer (verbatim-ish):** "This platform is undergoing a privacy and cybersecurity review
  coordinated with the Division of Information Technology (DoIT). Sensitive personal information is
  encrypted at rest, access is role-restricted, and demographic data is collected only with explicit,
  revocable consent."
- **GDPR-style consent** checkbox on the demographics section: opt-in, explains purpose, right to withdraw.
- Sensitive fields encrypted (AES-256-GCM) — never logged, never in list responses.

## 8. File ownership map (who writes what — do NOT touch others' files)

Foundation (already created): root configs, `prisma/schema.prisma`, `tailwind.config.ts`,
`postcss.config.mjs`, `next.config.mjs`, `app/globals.css`, tsconfigs, package.jsons, this contract.

- **API-core**: `apps/api/src/index.ts`, `src/env.ts`, `src/db.ts`, `src/crypto.ts`,
  `src/auth/*` (jwt, password, middleware), `src/lib/*` (errors, validate), `src/types.ts`.
- **API-routes+engine+seed**: `apps/api/src/routes/*`, `apps/api/src/matching/*`,
  `apps/api/prisma/seed.ts`, `apps/api/src/matching/engine.test.ts`.
- **Web-foundation**: `apps/web/app/layout.tsx`, `apps/web/lib/*` (api client, types, utils, theme),
  `apps/web/components/ui/*` (Button, Input, Tag, MultiSelect, Tooltip, Card, ThemeToggle, Logo, SportIcon),
  `apps/web/components/layout/*` (Navbar, Footer).
- **Web-landing+about**: `apps/web/app/page.tsx`, `apps/web/app/about/page.tsx`,
  `apps/web/components/home/*`.
- **Web-forms**: `apps/web/app/join/athlete/page.tsx`, `apps/web/app/join/brand/page.tsx`,
  `apps/web/components/forms/*`.
- **Web-dashboards+search+matchcards**: `apps/web/app/dashboard/athlete/[id]/page.tsx`,
  `apps/web/app/dashboard/brand/[id]/page.tsx`, `apps/web/app/search/page.tsx`,
  `apps/web/components/match/MatchCard.tsx`, `apps/web/components/dashboard/*`,
  `apps/web/components/search/*`.
- **Docs**: `README.md`, `docs/STYLE_GUIDE.md`, `docs/ARCHITECTURE.md`, `.storybook/*` + `*.stories.tsx`.

Shared frontend imports use the `@/` path alias (configured in tsconfig → maps to `apps/web/`).
Shared types live in `apps/web/lib/types.ts` (frontend) and `apps/api/src/types.ts` (backend);
keep MatchView / form payloads identical to §3 and §5.
