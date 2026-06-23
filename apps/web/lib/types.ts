/**
 * NextPlay Collective — Shared TypeScript types (frontend)
 * Mirrors CONTRACT.md §3 (MatchView) and §5 (AthleteForm, BrandForm)
 */

/* ─────────────────────────────────────────────────────────────
   Enums (from schema.prisma, verbatim)
   ─────────────────────────────────────────────────────────────*/

export enum Role {
  ATHLETE = "ATHLETE",
  BRAND = "BRAND",
  ADMIN = "ADMIN"
}

export enum IncomeRange {
  UNDER_25K = "UNDER_25K",
  R25K_50K = "R25K_50K",
  R50K_100K = "R50K_100K",
  R100K_250K = "R100K_250K",
  OVER_250K = "OVER_250K"
}

export enum ContractType {
  ONE_OFF = "ONE_OFF",
  SHORT_TERM = "SHORT_TERM",
  LONG_TERM = "LONG_TERM",
  AMBASSADOR = "AMBASSADOR",
  AFFILIATE = "AFFILIATE",
  APPEARANCE = "APPEARANCE"
}

export enum OpportunityType {
  SOCIAL_POST = "SOCIAL_POST",
  PRODUCT_SEEDING = "PRODUCT_SEEDING",
  EVENT_APPEARANCE = "EVENT_APPEARANCE",
  BRAND_AMBASSADOR = "BRAND_AMBASSADOR",
  CONTENT_SERIES = "CONTENT_SERIES",
  AUTOGRAPH_SIGNING = "AUTOGRAPH_SIGNING",
  CHARITY = "CHARITY"
}

export enum CampaignStatus {
  DRAFT = "DRAFT",
  ACTIVE = "ACTIVE",
  PAUSED = "PAUSED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED"
}

/* ─────────────────────────────────────────────────────────────
   Human labels for all enums (frontend display)
   ─────────────────────────────────────────────────────────────*/

export const INCOME_RANGE_LABELS: Record<IncomeRange, string> = {
  [IncomeRange.UNDER_25K]: "Under $25K",
  [IncomeRange.R25K_50K]: "$25K–$50K",
  [IncomeRange.R50K_100K]: "$50K–$100K",
  [IncomeRange.R100K_250K]: "$100K–$250K",
  [IncomeRange.OVER_250K]: "Over $250K"
};

export const CONTRACT_TYPE_LABELS: Record<ContractType, string> = {
  [ContractType.ONE_OFF]: "One-Off",
  [ContractType.SHORT_TERM]: "Short-Term (< 3 months)",
  [ContractType.LONG_TERM]: "Long-Term (3+ months)",
  [ContractType.AMBASSADOR]: "Ambassador",
  [ContractType.AFFILIATE]: "Affiliate",
  [ContractType.APPEARANCE]: "Appearance/Event"
};

export const OPPORTUNITY_TYPE_LABELS: Record<OpportunityType, string> = {
  [OpportunityType.SOCIAL_POST]: "Social Media Post",
  [OpportunityType.PRODUCT_SEEDING]: "Product Seeding",
  [OpportunityType.EVENT_APPEARANCE]: "Event Appearance",
  [OpportunityType.BRAND_AMBASSADOR]: "Brand Ambassador",
  [OpportunityType.CONTENT_SERIES]: "Content Series",
  [OpportunityType.AUTOGRAPH_SIGNING]: "Autograph Signing",
  [OpportunityType.CHARITY]: "Charity Partnership"
};

export const CONTRACT_TYPE_OPTIONS = Object.values(ContractType);
export const OPPORTUNITY_TYPE_OPTIONS = Object.values(OpportunityType);
export const INCOME_RANGE_OPTIONS = Object.values(IncomeRange);

/* ─────────────────────────────────────────────────────────────
   Curated option lists for forms
   ─────────────────────────────────────────────────────────────*/

export const SPORTS = [
  "American Football",
  "Baseball",
  "Basketball",
  "Cross Country",
  "Field Hockey",
  "Golf",
  "Ice Hockey",
  "Lacrosse",
  "Soccer",
  "Softball",
  "Swimming & Diving",
  "Tennis",
  "Track & Field",
  "Volleyball",
  "Water Polo",
  "Wrestling",
  "Gymnastics",
  "Cheerleading",
  "Rowing",
  "Skiing",
  "Skateboarding",
  "Surfing",
  "Mixed Martial Arts",
  "Esports"
];

export const VALUES = [
  "Community",
  "Wellness",
  "Sustainability",
  "Faith",
  "Education",
  "Hustle",
  "Inclusion",
  "Innovation",
  "Performance",
  "Mental Health",
  "Local Impact",
  "Social Justice",
  "Environmental Action",
  "Youth Development",
  "Women Empowerment",
  "Cultural Pride"
];

export const AUDIENCE_SEGMENTS = [
  "Gen-Z fitness enthusiasts",
  "College sports fans",
  "Young professionals",
  "Local community",
  "Parent audience",
  "Gaming/esports fans",
  "Sustainability advocates",
  "Fashion-forward youth",
  "Mental health community",
  "BIPOC-focused",
  "Faith-based communities",
  "Women & non-binary"
];

export const GEO_SUGGESTIONS = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
  "National",
  "Online"
];

/* ─────────────────────────────────────────────────────────────
   Core domain types (users, profiles, etc.)
   ─────────────────────────────────────────────────────────────*/

export type User = {
  id: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
};

export type AthleteProfile = {
  id: string;
  userId?: string;
  name: string;
  photoUrl?: string;
  bio?: string;
  school?: string;
  sports: string[];
  degrees: string[];
  values: string[];
  geographicFocus: string[];
  targetAudience: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  audienceFit: number;
  followers: number;
  engagementRate: number;
  incomeRange?: IncomeRange;
  budgetMin?: number;
  budgetMax?: number;
  createdAt: string;
  updatedAt: string;
};

export type BrandProfile = {
  id: string;
  userId?: string;
  name: string;
  logoUrl?: string;
  description?: string;
  industry?: string;
  campaignGoal?: string;
  targetAudience: string[];
  geographicFocus: string[];
  interestAreas: string[];
  interestFreeText?: string;
  values: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  budgetMin?: number;
  budgetMax?: number;
  createdAt: string;
  updatedAt: string;
};

/* ─────────────────────────────────────────────────────────────
   Match view (rendered on frontend)
   ─────────────────────────────────────────────────────────────*/

export type MatchBreakdown = {
  audienceFit: number;
  sport: number;
  geography: number;
  values: number;
  budget: number;
  opportunity: number;
};

export type MatchView = {
  id: string;
  score: number; // 0-100
  explanation: string; // "why this matched" sentence
  breakdown: MatchBreakdown;
  athlete?: {
    id: string;
    name: string;
    photoUrl?: string;
    sports: string[];
    followers: number;
    engagementRate: number;
    geographicFocus: string[];
    values: string[];
  };
  brand?: {
    id: string;
    name: string;
    logoUrl?: string;
    industry?: string;
    geographicFocus: string[];
    values: string[];
    budgetMin?: number;
    budgetMax?: number;
  };
};

/* ─────────────────────────────────────────────────────────────
   Interest form payloads (frontend → backend)
   ─────────────────────────────────────────────────────────────*/

export type AthleteForm = {
  name: string;
  email?: string;
  password?: string;
  photoUrl?: string;
  bio?: string;
  school?: string;
  sports: string[]; // required, >=1
  degrees: string[];
  values: string[];
  geographicFocus: string[];
  targetAudience: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  audienceFit: number; // 0-100
  followers: number;
  engagementRate: number;
  incomeRange?: IncomeRange;
  budgetMin?: number;
  budgetMax?: number;
  demographicsConsent: boolean;
  genderIdentity?: string;
  race?: string;
  ethnicity?: string;
};

export type BrandForm = {
  name: string;
  email?: string;
  password?: string;
  logoUrl?: string;
  description?: string;
  industry?: string;
  campaignGoal?: string;
  targetAudience: string[];
  geographicFocus: string[];
  interestAreas: string[];
  interestFreeText?: string;
  values: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  budgetMin?: number;
  budgetMax?: number;
};

/* ─────────────────────────────────────────────────────────────
   Campaign and submissions
   ─────────────────────────────────────────────────────────────*/

export type Campaign = {
  id: string;
  brandId: string;
  athleteId?: string;
  name: string;
  status: CampaignStatus;
  budget?: number;
  startDate?: string;
  endDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type InterestSubmission = {
  id: string;
  type: Role;
  payload: Record<string, unknown>;
  createdAt: string;
};

/* ─────────────────────────────────────────────────────────────
   API request/response shapes
   ─────────────────────────────────────────────────────────────*/

export type AuthResponse = {
  token: string;
  user: User;
};

export type ErrorResponse = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export type ListResponse<T> = {
  items: T[];
  total: number;
};

export type DashboardAthlete = {
  profile: AthleteProfile;
  matches: MatchView[];
  analytics: {
    totalMatches: number;
    topMatches: MatchView[];
  };
  submissions: InterestSubmission[];
};

export type DashboardBrand = {
  profile: BrandProfile;
  matches: MatchView[];
  campaigns: Campaign[];
};

export type SearchResponse = {
  athletes: AthleteProfile[];
  brands: BrandProfile[];
};
