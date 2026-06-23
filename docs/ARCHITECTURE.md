# NextPlay Collective — Architecture

A comprehensive overview of the system design, data flow, security model, and folder structure for the rule-based NIL matchmaking platform.

## System Overview Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         NextPlay Collective                              │
└─────────────────────────────────────────────────────────────────────────┘

FRONTEND (Next.js 15, React 19, Tailwind CSS)
┌────────────────────────────────────────────────────────────────┐
│  http://localhost:3000                                         │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Navbar (Logo, Nav Links, Auth, Theme Toggle)            │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ Landing      │  │ Join Form    │  │ Dashboard    │        │
│  │ (/)          │  │ (/join/*)    │  │ (/dashboard) │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│         │                  │                  │                │
│         └──────────────────┼──────────────────┘                │
│                            │                                   │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Search Page (/search)                                   │  │
│  │  - Global search (athlete / brand)                      │  │
│  │  - Filters (sport, geo, values, budget)                │  │
│  │  - Results grid with cards                             │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Match Cards (flipcard animation, 3D perspective)        │  │
│  │  - Front: photo, stats                                  │  │
│  │  - Back: "why this matched" explanation                 │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                │
│  ┌────────────────────────────────────────────────────────┐   │
│  │ Footer (Links, Privacy Notice, Social)                │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                │
│  HTTP Client (axios + Bearer JWT token)                       │
└────────────────────────────────────────────────────────────────┘
         │
         │ (CORS-enabled)
         │
         ▼
BACKEND (Express + Node.js)
┌────────────────────────────────────────────────────────────────┐
│  http://localhost:4000                                         │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Express Server (port 4000)                              │ │
│  │  - CORS middleware (allow frontend origin)              │ │
│  │  - JWT verification middleware                          │ │
│  │  - Rate limiting (optional)                             │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  Routes:                                                       │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │ /api/auth    │ │ /api/forms   │ │ /api/search  │          │
│  │  - register  │ │  - athlete   │ │  (global)    │          │
│  │  - login     │ │  - brand     │ └──────────────┘          │
│  │  - me        │ └──────────────┘                           │
│  └──────────────┘                                             │
│                                                                │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │ /api/athletes│ │ /api/brands  │ │ /api/matches │          │
│  │  - GET (list)│ │  - GET (list)│ │  - GET       │          │
│  │  - GET (id)  │ │  - GET (id)  │ │  - recompute │          │
│  │  - PUT       │ │  - PUT       │ │  (ADMIN)     │          │
│  └──────────────┘ └──────────────┘ └──────────────┘          │
│                                                                │
│  ┌──────────────┐ ┌──────────────────────────────────────┐   │
│  │ /api/        │ │ /api/dashboard/athlete/:id           │   │
│  │ campaigns    │ │ /api/dashboard/brand/:id             │   │
│  │              │ └──────────────────────────────────────┘   │
│  └──────────────┘                                             │
│                                                                │
│  Matching Engine:                                             │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ scoreMatch(athlete, brand) → { score, breakdown }       │ │
│  │  - Rule-based, transparent, NO ML                       │ │
│  │  - 6 weighted criteria (audienceFit, sport, geo, ...)  │ │
│  │  - Pure functions, fully testable                       │ │
│  │                                                          │ │
│  │ explainMatch(...) → string                              │ │
│  │  - Plain-language explanation of match                  │ │
│  │  - Names top 1-2 contributing criteria                  │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
         │
         │ (SQL queries)
         │
         ▼
DATABASE (PostgreSQL via Prisma ORM)
┌────────────────────────────────────────────────────────────────┐
│  postgresql://localhost:5432/nextplay_dev                      │
│                                                                │
│  Tables:                                                       │
│  ┌──────────────────┐  ┌──────────────────┐                 │
│  │ User             │  │ AthleteProfile   │                 │
│  │ - id (PK)        │  │ - id (PK)        │                 │
│  │ - email          │  │ - userId (FK)    │                 │
│  │ - passwordHash   │  │ - name, photo    │                 │
│  │ - role (enum)    │  │ - sports[]       │                 │
│  │ - createdAt      │  │ - followers      │                 │
│  │ - updatedAt      │  │ - engagement     │                 │
│  │                  │  │ - values[]       │                 │
│  │                  │  │ - *Enc (AES-256-GCM) │             │
│  │                  │  │ - demographics   │                 │
│  │                  │  │   (encrypted)    │                 │
│  └──────────────────┘  └──────────────────┘                 │
│        │ 1:1 ref             │                               │
│        └─────────────────────┘                               │
│                                                                │
│  ┌──────────────────┐  ┌──────────────────┐                 │
│  │ BrandProfile     │  │ Match            │                 │
│  │ - id (PK)        │  │ - id (PK)        │                 │
│  │ - userId (FK)    │  │ - athleteId (FK) │                 │
│  │ - name, logo     │  │ - brandId (FK)   │                 │
│  │ - industry       │  │ - score (0-100)  │                 │
│  │ - targetAudience │  │ - breakdown (JSON)               │
│  │ - values[]       │  │ - explanation    │                 │
│  │ - budgetMin/Max  │  │ - createdAt      │                 │
│  │ - interestAreas[]│  │                  │                 │
│  │ - contractTypes[]│  │ (unique on       │                 │
│  │ - etc.           │  │  [athleteId,     │                 │
│  │                  │  │  brandId])       │                 │
│  └──────────────────┘  └──────────────────┘                 │
│        │ 1:1 ref                                             │
│        └──────────────────────────────────────────────────┐  │
│                                                           │  │
│  ┌──────────────────┐  ┌──────────────────────────────┐  │  │
│  │ Campaign         │  │ InterestSubmission (audit)   │  │  │
│  │ - id (PK)        │  │ - id (PK)                    │  │  │
│  │ - brandId (FK)   │  │ - type (ATHLETE|BRAND)       │  │  │
│  │ - athleteId (FK) │  │ - payload (JSON)             │  │  │
│  │ - name           │  │ - createdAt                  │  │  │
│  │ - status (enum)  │  │                              │  │  │
│  │ - budget         │  │ (Raw submission trail for    │  │  │
│  │ - dates          │  │  debugging + analytics)      │  │  │
│  │ - notes          │  │                              │  │  │
│  └──────────────────┘  └──────────────────────────────┘  │  │
│        │ 1:N rel                                             │  │
│        └─────────────────────────────────────────────────┘  │
│                                                                │
│ Indices:                                                       │
│  - Match(athleteId, score)                                   │
│  - Match(brandId, score)                                     │
│  - AthleteProfile(followers)                                 │
│  - User(email) — UNIQUE                                      │
│  - Match(athleteId, brandId) — UNIQUE                        │
└────────────────────────────────────────────────────────────────┘
```

## Data Model Summary

### User (Auth Foundation)
- **id** (PK): CUID
- **email** (UNIQUE): Contact
- **passwordHash**: bcryptjs, 10 salt rounds
- **role** (ENUM): ATHLETE, BRAND, ADMIN
- **createdAt / updatedAt**: Timestamps
- **Relations:** athlete (1:1), brand (1:1)

### AthleteProfile (Primary Athlete Data)
- **id** (PK): CUID
- **userId** (FK, UNIQUE): Link to User account (optional for form-only submissions)
- **name, photoUrl, bio, school**: Strings
- **sports[]**: Array of strings (e.g., ["basketball", "track"])
- **values[]**: Shared values (e.g., ["sustainability", "diversity"])
- **followers, engagementRate**: Analytics
- **budgetMin, budgetMax**: Desired deal value range
- **geographicFocus[]**: Free-text location tags
- **targetAudience[]**: Audience demographics (e.g., ["Gen-Z", "fitness enthusiasts"])
- **contractTypes[]**: Enum array (ONE_OFF, SHORT_TERM, LONG_TERM, AMBASSADOR, etc.)
- **opportunityTypes[]**: Enum array (SOCIAL_POST, PRODUCT_SEEDING, etc.)
- **audienceFit** (0-100): Self-rated audience alignment
- **Demographics (AES-256-GCM encrypted):**
  - **genderIdentityEnc**: Only populated if `demographicsConsent: true`
  - **raceEnc**: Only populated if `demographicsConsent: true`
  - **ethnicityEnc**: Only populated if `demographicsConsent: true`
  - **demographicsConsent**: Boolean flag
- **Relations:** user (1:1), matches (1:N), campaigns (1:N)

### BrandProfile (Primary Brand Data)
- **id** (PK): CUID
- **userId** (FK, UNIQUE): Link to User account (optional)
- **name, logoUrl, industry, description, campaignGoal**: Strings
- **targetAudience[]**: Audience demographics
- **geographicFocus[]**: Free-text location tags
- **interestAreas[]**: Sports/verticals of interest
- **interestFreeText**: Free-text search expansion
- **values[]**: Shared values
- **contractTypes[], opportunityTypes[]**: Enum arrays
- **budgetMin, budgetMax**: Available budget range
- **Relations:** user (1:1), matches (1:N), campaigns (1:N)

### Match (Precomputed Rule-Based Matches)
- **id** (PK): CUID
- **athleteId, brandId** (FKs): Unique composite key
- **score** (0-100): Final weighted score
- **breakdown** (JSON): Per-criterion sub-scores
  ```json
  {
    "audienceFit": 95,
    "sport": 80,
    "geography": 100,
    "values": 80,
    "budget": 70,
    "opportunity": 75
  }
  ```
- **explanation** (text): Plain-language "why this matched" sentence
- **createdAt**: When match was computed
- **Indices:** (athleteId, score), (brandId, score) for efficient TOP-K queries
- **Unique Constraint:** [athleteId, brandId]
- **Persistence Rule:** Only store if score ≥ 1

### Campaign (Brand Campaign Management)
- **id** (PK): CUID
- **brandId** (FK): Brand owns campaign
- **athleteId** (FK, nullable): Assigned athlete (optional, can be updated)
- **name, budget, startDate, endDate, notes**: Campaign metadata
- **status** (ENUM): DRAFT, ACTIVE, PAUSED, COMPLETED, CANCELLED
- **createdAt, updatedAt**: Timestamps

### InterestSubmission (Audit Trail)
- **id** (PK): CUID
- **type** (ENUM): ATHLETE or BRAND
- **payload** (JSON): Raw form submission data (AthleteForm or BrandForm)
- **createdAt**: Submission timestamp
- **Purpose:** Debugging, analytics, future recommendation engine training

## Request Flow (Example: Athlete Discovers Brands)

```
┌─────────────────────────────────────────────────────────────────────┐
│ SCENARIO: Athlete visits dashboard, sees top matched brands        │
└─────────────────────────────────────────────────────────────────────┘

1. FRONTEND (React)
   ┌─────────────────────────────────────────────────────────┐
   │ User navigates to /dashboard/athlete/[id]               │
   │ - useEffect fetches user profile + matches              │
   │ - React renders dashboard layout                        │
   └─────────────────────────────────────────────────────────┘
                           │
                           ▼
2. API REQUEST (Axios)
   ┌─────────────────────────────────────────────────────────┐
   │ GET /api/dashboard/athlete/:id                          │
   │ Headers: Authorization: Bearer <JWT token>              │
   │                                                         │
   │ (Axios client auto-adds token from localStorage)        │
   └─────────────────────────────────────────────────────────┘
                           │
                           ▼
3. BACKEND (Express)
   ┌─────────────────────────────────────────────────────────┐
   │ Route Handler: GET /api/dashboard/athlete/:id           │
   │                                                         │
   │ Step A: Verify JWT token                               │
   │  - Extract userId from payload                          │
   │  - Verify ATHLETE role or ADMIN                         │
   │                                                         │
   │ Step B: Fetch athlete profile from database             │
   │  - SELECT * FROM AthleteProfile WHERE id = :id          │
   │  - EXCLUDE encrypted demographic fields                 │
   │    (only show to owner; ADMIN can see all)              │
   │                                                         │
   │ Step C: Fetch top matches                               │
   │  - SELECT * FROM Match WHERE athleteId = :id            │
   │    ORDER BY score DESC LIMIT 20                         │
   │  - JOIN with BrandProfile to get brand details          │
   │                                                         │
   │ Step D: Build MatchView objects                         │
   │  - Include brand id, name, logo, industry, values       │
   │  - Include match score, breakdown, explanation          │
   │                                                         │
   │ Step E: Fetch analytics (optional)                      │
   │  - Count total matches for this athlete                 │
   │  - Count active campaigns                               │
   │                                                         │
   │ Return JSON response                                    │
   └─────────────────────────────────────────────────────────┘
                           │
                           ▼
4. DATABASE QUERIES (Prisma)
   ┌─────────────────────────────────────────────────────────┐
   │ PostgreSQL                                              │
   │  1. SELECT athlete profile (exclude *Enc columns)       │
   │  2. SELECT top 20 matches (score DESC, indexed)         │
   │  3. SELECT matching brand profiles (eager load)         │
   │  4. COUNT(Match) for athlete analytics                  │
   │                                                         │
   │ Index usage: Match(athleteId, score) ← fast lookup      │
   └─────────────────────────────────────────────────────────┘
                           │
                           ▼
5. RESPONSE (JSON)
   ┌─────────────────────────────────────────────────────────┐
   │ HTTP 200 OK                                             │
   │ {                                                       │
   │   "profile": { athlete data },                          │
   │   "matches": [                                          │
   │     {                                                   │
   │       "id": "cuid",                                     │
   │       "score": 86,                                      │
   │       "explanation": "Strong fit — you both...",       │
   │       "breakdown": { audienceFit: 95, sport: 80, ... },│
   │       "brand": { id, name, logo, industry, ... }       │
   │     },                                                  │
   │     ...                                                 │
   │   ],                                                    │
   │   "analytics": { totalMatches: 42, campaigns: 2 }       │
   │ }                                                       │
   └─────────────────────────────────────────────────────────┘
                           │
                           ▼
6. FRONTEND RENDER
   ┌─────────────────────────────────────────────────────────┐
   │ React updates state with match data                     │
   │ MatchCard components render:                            │
   │  - Front: Brand logo, name, industry                    │
   │  - Back (on flip): Score 86/100, explanation, criteria  │
   │                                                         │
   │ User can:                                               │
   │  - Click "View Profile" → /brand/:id                    │
   │  - Flip card to see why matched                         │
   │  - Manage campaign assignment                           │
   └─────────────────────────────────────────────────────────┘
```

## Matching Engine Deep Dive

### Processing: Form Submission → Auto-Match

```
┌─────────────────────────────────────────────────────────────────┐
│ USER FILLS ATHLETE FORM                                         │
│  - Name, sports, audience, values, budget, etc.                │
└─────────────────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────────┐
│ FRONTEND: Validate with Zod                                     │
│  - Check required fields                                        │
│  - Ensure sports array ≥ 1 item                                │
│  - Budget ranges sensible                                       │
└─────────────────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────────┐
│ POST /api/forms/athlete { athleteForm }                         │
│  - Bearer token optional (form allows account creation)         │
│  - Body: AthleteForm (see CONTRACT.md §5)                       │
└─────────────────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────────┐
│ BACKEND: Route Handler                                          │
│  1. Validate payload with Zod schema                            │
│  2. If password provided → create User + hash password          │
│  3. Create AthleteProfile in database                           │
│     - Store encrypted demographics if consent: true             │
│     - Save raw form payload to InterestSubmission (audit)      │
│  4. Trigger match engine                                        │
└─────────────────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────────┐
│ MATCHING ENGINE: scoreMatch(athlete, brand)                     │
│                                                                │
│ For each brand in database:                                    │
│  1. Compute audienceFit score (0-100)                          │
│     - Jaccard(athlete.targetAudience, brand.targetAudience)   │
│     - Nudge by athlete.audienceFit (self-rated 0-100)         │
│                                                                │
│  2. Compute sport score (0-100)                                │
│     - Does brand mention athlete's sports?                     │
│     - Overlap(athlete.sports, brand.interestAreas) × 100      │
│                                                                │
│  3. Compute geography score (0-100)                            │
│     - Overlap(athlete.geographicFocus, brand.geographicFocus) │
│     - Brand "national"/"online"/empty = 70 (wildcard)         │
│                                                                │
│  4. Compute values score (0-100)                               │
│     - Jaccard(athlete.values, brand.values) × 100             │
│                                                                │
│  5. Compute budget score (0-100)                               │
│     - Do ranges overlap? → 100                                 │
│     - Adjacent (within 10%)? → 60                              │
│     - No overlap? → 20                                         │
│     - Adjust for income tier (athlete.incomeRange)            │
│                                                                │
│  6. Compute opportunity score (0-100)                          │
│     - Overlap(athlete.opportunityTypes, brand.opportunityTypes)
│                                                                │
│  Combine: score = ROUND(                                       │
│    0.30 × audienceFit +                                        │
│    0.25 × sport +                                              │
│    0.15 × geography +                                          │
│    0.15 × values +                                             │
│    0.10 × budget +                                             │
│    0.05 × opportunity                                          │
│  )                                                              │
│                                                                │
│  Generate explanation: explainMatch(athlete, brand, breakdown) │
│   - Name top 1-2 contributing criteria                         │
│   - Plain-language sentence (e.g., "Strong fit — you both...")│
│                                                                │
│  If score ≥ 1 → Upsert Match record                            │
└─────────────────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────────┐
│ RESPONSE: Return auto-matched brands                            │
│ {                                                               │
│   "athlete": { profile },                                       │
│   "matches": [MatchView, MatchView, ...] // sorted by score    │
│ }                                                               │
│                                                                │
│ Athlete sees top 3-5 matches on success page                   │
└─────────────────────────────────────────────────────────────────┘
```

### Testing the Engine

Unit tests in `apps/api/src/matching/engine.test.ts`:
- Test scoreMatch with known athlete/brand pairs
- Verify breakdown sub-scores
- Check explanation text non-empty
- Verify edge cases (empty arrays, null budgets, etc.)
- Ensure weights sum to 1.0

```bash
npm run test:api  # Run matching engine unit tests
```

## Security Model

### Authentication (JWT)

```
1. User registers / logs in
   └─ POST /api/auth/register or /api/auth/login
      ├─ Validate email/password
      ├─ Hash password (bcryptjs, 10 rounds)
      ├─ Create User record
      └─ Generate JWT token: sign({ userId, role }, JWT_SECRET, expiresIn: 24h)

2. Token stored on frontend
   └─ localStorage.setItem('auth-token', token)

3. Client sends token on every request
   └─ GET /api/dashboard/athlete/:id
      ├─ Headers: Authorization: Bearer <token>
      └─ Axios interceptor auto-adds header

4. Backend verifies token
   └─ JWT middleware
      ├─ Extract token from header
      ├─ Verify signature with JWT_SECRET
      ├─ Check expiration
      ├─ Extract userId + role
      └─ Attach to req.user
```

### Authorization (RBAC)

```
ATHLETE:
  ✅ Read own profile
  ✅ Read own matches
  ✅ Read own dashboard
  ✅ Update own profile
  ✅ Create campaigns (optional)
  ❌ See other athletes' demographics
  ❌ Approve other athletes
  ❌ Admin functions

BRAND:
  ✅ Read own profile
  ✅ Read own matches
  ✅ Read own dashboard
  ✅ Manage own campaigns
  ✅ Assign athletes to campaigns
  ✅ Read athlete profiles (public, no demographics)
  ❌ See athlete demographics (encrypted)
  ❌ Approve other brands
  ❌ Admin functions

ADMIN:
  ✅ Read all profiles (including encrypted demographics)
  ✅ Read all matches
  ✅ Recompute all matches
  ✅ Approve/delete athletes + brands (future)
  ✅ View analytics
  ✅ Manage users

Middleware Example:
  router.get(
    '/dashboard/athlete/:id',
    verifyToken,
    authorizeAthleteOrAdmin,  // Checks req.user.role + ownership
    dashboardHandler
  )
```

### Encryption (AES-256-GCM)

Sensitive demographic data is encrypted at rest:

```typescript
// Encryption (backend, crypto.ts)
encryptAES256GCM(plaintext: string, key: string): string
  → Generates random 12-byte IV
  → Generates 32-byte key from password
  → Encrypts with AES-256-GCM
  → Returns "iv:ciphertext:authTag" (base64-encoded)

// Decryption
decryptAES256GCM(ciphertext: string, key: string): string
  → Splits "iv:ciphertext:authTag"
  → Verifies authTag (detects tampering)
  → Decrypts plaintext
  → Returns original value

// Usage in AthleteProfile
genderIdentityEnc: encryptAES256GCM("she/her", "secret-key")
// Stored in DB: "abc123...base64"

// Retrieval (only to owning athlete or ADMIN)
const decrypted = decryptAES256GCM(profile.genderIdentityEnc, "secret-key")
```

**Key Management:**
- `JWT_SECRET` and encryption key stored in environment variables (never hardcoded)
- Different key per athlete profile (TBD: derive from userId)
- No key rotations in MVP (out of scope)
- Audit logs: Who accessed encrypted data and when (InterestSubmission table)

### Data Privacy

```
PUBLIC ENDPOINTS (No Auth):
  GET /api/athletes
    ├─ Returns: id, name, photo, sports, followers, engagement, geo, values
    └─ EXCLUDES: email, password, encrypted demographics

  GET /api/athletes/:id
    ├─ Returns: public profile fields
    └─ EXCLUDES: demographics, budget, contact info

PRIVATE ENDPOINTS (Needs Auth + Ownership):
  GET /api/dashboard/athlete/:id
    ├─ If auth.userId === athlete.userId → return full profile (including demographics)
    ├─ If auth.role === ADMIN → return full profile
    └─ Else → HTTP 403 Forbidden

  PUT /api/athletes/:id
    ├─ If auth.userId === athlete.userId → update own profile
    ├─ If auth.role === ADMIN → update any profile
    └─ Else → HTTP 403 Forbidden
```

## Folder Map

```
nextplay-collective/
│
├── README.md (project overview, setup, API reference)
├── CONTRACT.md (locked data model, design tokens, shapes)
├── package.json (workspace root)
│
├── apps/
│   ├── api/ ....................................... Backend (Express)
│   │   ├── src/
│   │   │   ├── index.ts ...................... Server entry, middleware setup
│   │   │   ├── env.ts ........................ Environment variable validation
│   │   │   ├── db.ts ......................... Prisma client instance
│   │   │   ├── crypto.ts ..................... AES-256-GCM encryption utils
│   │   │   ├── types.ts ...................... TypeScript interfaces (shared frontend-backend)
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   ├── jwt.ts ................... JWT sign/verify
│   │   │   │   ├── password.ts .............. bcryptjs hash/compare
│   │   │   │   └── middleware.ts ............ verifyToken, authorizeRole
│   │   │   │
│   │   │   ├── lib/
│   │   │   │   ├── errors.ts ............... Error classes (ValidationError, UnauthorizedError, etc.)
│   │   │   │   ├── validate.ts ............. Zod schemas (AthleteForm, BrandForm, etc.)
│   │   │   │   └── response.ts ............. Standard JSON response shape { error, data }
│   │   │   │
│   │   │   ├── routes/
│   │   │   │   ├── auth.ts ................. POST /auth/register, /login, GET /me
│   │   │   │   ├── forms.ts ................ POST /forms/athlete, /brand (auto-match)
│   │   │   │   ├── athletes.ts ............. GET /athletes, GET /athletes/:id, PUT /athletes/:id
│   │   │   │   ├── brands.ts ............... GET /brands, GET /brands/:id, PUT /brands/:id
│   │   │   │   ├── matches.ts .............. GET /matches/athlete/:id, /brand/:id, POST /recompute
│   │   │   │   ├── search.ts ............... GET /search (global search)
│   │   │   │   ├── campaigns.ts ............ GET /campaigns, POST, PUT
│   │   │   │   ├── dashboard.ts ............ GET /dashboard/athlete/:id, /brand/:id
│   │   │   │   └── health.ts ............... GET /health
│   │   │   │
│   │   │   └── matching/
│   │   │       ├── engine.ts ............... scoreMatch(), explainMatch()
│   │   │       ├── engine.test.ts .......... Unit tests for matching logic
│   │   │       └── recompute.ts ............ Batch recompute all matches
│   │   │
│   │   ├── prisma/
│   │   │   ├── schema.prisma ............... Data model (User, AthleteProfile, BrandProfile, Match, etc.)
│   │   │   ├── seed.ts ..................... Seed demo data (athlete@demo.com, brand@demo.com, admin@demo.com)
│   │   │   └── migrations/ ................. Migration files (auto-generated)
│   │   │
│   │   ├── tsconfig.json .................... TypeScript config (CommonJS, strict)
│   │   ├── package.json ..................... Dependencies (express, prisma, zod, bcryptjs, jsonwebtoken)
│   │   ├── .env.example ..................... Sample environment variables
│   │   └── dist/ ............................ Build output (tsc)
│   │
│   └── web/ ....................................... Frontend (Next.js)
│       ├── app/
│       │   ├── layout.tsx .................. Root layout (fonts, theme provider)
│       │   ├── globals.css ................. Design tokens (Jersey palette)
│       │   ├── page.tsx .................... Landing page (/)
│       │   │
│       │   ├── about/
│       │   │   └── page.tsx ................ About page (/about)
│       │   │
│       │   ├── join/
│       │   │   ├── athlete/
│       │   │   │   └── page.tsx ............ Athlete onboarding (/join/athlete)
│       │   │   └── brand/
│       │   │       └── page.tsx ............ Brand onboarding (/join/brand)
│       │   │
│       │   ├── search/
│       │   │   └── page.tsx ................ Global search (/search)
│       │   │
│       │   ├── dashboard/
│       │   │   ├── athlete/[id]/
│       │   │   │   └── page.tsx ............ Athlete dashboard
│       │   │   └── brand/[id]/
│       │   │       └── page.tsx ............ Brand dashboard
│       │   │
│       │   └── login/ (optional)
│       │       └── page.tsx ................ Login page
│       │
│       ├── components/
│       │   ├── ui/ ......................... Reusable UI primitives
│       │   │   ├── Button.tsx ............. CTA button (primary/secondary/tertiary)
│       │   │   ├── Button.stories.tsx ...... Storybook stories
│       │   │   ├── Input.tsx .............. Text input, number, textarea
│       │   │   ├── Select.tsx ............. Single-select dropdown
│       │   │   ├── MultiSelect.tsx ........ Multi-select with search
│       │   │   ├── Tag.tsx ................ Tag pill (static/dismissible)
│       │   │   ├── Tag.stories.tsx ........ Storybook stories
│       │   │   ├── Card.tsx ............... Reusable card wrapper
│       │   │   ├── Tooltip.tsx ............ Hover/focus tooltip
│       │   │   ├── ThemeToggle.tsx ........ Dark/light mode toggle
│       │   │   ├── Logo.tsx ............... NextPlay logo (variants)
│       │   │   ├── SportIcon.tsx .......... SVG sports icons
│       │   │   └── Textarea.tsx ........... Multi-line text input
│       │   │
│       │   ├── layout/ .................... Page layout components
│       │   │   ├── Navbar.tsx ............. Header (logo, nav, auth, theme toggle)
│       │   │   └── Footer.tsx ............. Footer (links, privacy)
│       │   │
│       │   ├── home/ ...................... Landing page sections
│       │   │   ├── HeroSection.tsx ........ Hero with CTAs
│       │   │   ├── HowItWorks.tsx ......... 3-step process
│       │   │   ├── Stats.tsx .............. Carousel / stat cards
│       │   │   └── CTA.tsx ................ Call-to-action
│       │   │
│       │   ├── forms/ ..................... Form components
│       │   │   ├── AthleteForm.tsx ........ Multi-step athlete onboarding
│       │   │   ├── BrandForm.tsx .......... Multi-step brand onboarding
│       │   │   ├── DemographicsSection.tsx ..................... Optional demographics + consent
│       │   │   └── PrivacyNotice.tsx ...... DoIT disclaimer
│       │   │
│       │   ├── match/ ..................... Match display components
│       │   │   ├── MatchCard.tsx .......... Flip card (front/back)
│       │   │   ├── MatchCard.stories.tsx .. Storybook stories
│       │   │   └── MatchList.tsx .......... Grid of match cards
│       │   │
│       │   ├── dashboard/ ................. Dashboard sections
│       │   │   ├── ProfileCard.tsx ........ User profile header
│       │   │   ├── AnalyticsWidget.tsx ... Stats (followers, matches, etc.)
│       │   │   └── CampaignTile.tsx ....... Campaign card
│       │   │
│       │   └── search/ ................... Search page components
│       │       ├── SearchFilters.tsx ...... Faceted filters
│       │       ├── ResultsGrid.tsx ........ Results layout
│       │       └── PaginationControl.tsx .. Load more / pagination
│       │
│       ├── lib/
│       │   ├── api.ts ..................... Axios instance (auto-adds Bearer token)
│       │   ├── types.ts ................... Frontend types (mirrors backend)
│       │   ├── theme.tsx .................. Dark/light mode context
│       │   └── utils.ts ................... Helper functions (cn, format, validation)
│       │
│       ├── .storybook/ ................... Storybook configuration
│       │   ├── main.ts ................... Storybook 8 config (Next.js framework)
│       │   ├── preview.tsx ............... Global styles, theme decorator
│       │   └── package.json .............. (included in root package.json)
│       │
│       ├── tailwind.config.ts ............ Tailwind config (Jersey tokens)
│       ├── next.config.mjs ............... Next.js config
│       ├── tsconfig.json ................. TypeScript config
│       └── package.json .................. Dependencies (next, react, tailwind, framer-motion)
│
└── docs/
    ├── STYLE_GUIDE.md .................... Design system (colors, typography, components)
    ├── ARCHITECTURE.md ................... This file (system overview, data flow, security)
    ├── screenshot.mjs .................... Playwright script for automated screenshots
    └── screenshots/ ...................... Output directory (generated PNGs)
```

## Performance Considerations

### Database Indexing
- **Match(athleteId, score)** → Fast `SELECT TOP-K` for athlete's matches
- **Match(brandId, score)** → Fast `SELECT TOP-K` for brand's matches
- **AthleteProfile(followers)** → Filter by follower count
- **User(email)** → UNIQUE for fast login lookup

### Query Optimization
- Use Prisma's `select` to exclude unnecessary columns
- Eager-load relationships (athlete + matches in one query)
- Paginate large result sets (`take`, `skip`)
- Cache match results if recompute is expensive

### Frontend Optimization
- Code-split pages (Next.js App Router automatic)
- Lazy-load images (next/image component)
- Debounce search input (200ms)
- Memoize expensive components (React.memo)

## Deployment Checklist

- [ ] Create `.env` files (DATABASE_URL, JWT_SECRET, etc.)
- [ ] Run `npm run db:migrate` on production database
- [ ] Run `npm run db:seed` (optional, for demo data)
- [ ] Build backend: `npm run build:api`
- [ ] Build frontend: `npm run build:web`
- [ ] Set `NEXT_PUBLIC_API_URL` for frontend (production backend URL)
- [ ] Deploy backend (Render/Railway/Fly.io)
- [ ] Deploy frontend (Vercel)
- [ ] Test end-to-end (register, match, search, dashboard)
- [ ] Monitor logs and errors
- [ ] Set up automated match recompute (cron job, optional)

---

**Questions?** Refer to CONTRACT.md for locked shapes, or README.md for setup instructions.
