import { Role, IncomeRange, ContractType, OpportunityType } from '@prisma/client';

/**
 * Match view — what the frontend renders.
 * Returned by match endpoints.
 */
export interface MatchView {
  id: string;
  score: number; // 0-100
  explanation: string; // "why this matched" sentence
  breakdown: {
    audienceFit: number;
    sport: number;
    geography: number;
    values: number;
    budget: number;
    opportunity: number;
  };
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
}

/**
 * Athlete interest form payload.
 * Posted to POST /api/forms/athlete.
 */
export interface AthleteForm {
  name: string;
  email?: string;
  password?: string;
  photoUrl?: string;
  bio?: string;
  school?: string;
  sports: string[]; // multi-select, required (>=1)
  degrees: string[]; // multi-entry
  values: string[];
  geographicFocus: string[]; // free-text tags
  targetAudience: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  audienceFit: number; // 0-100
  followers: number;
  engagementRate: number;
  incomeRange?: IncomeRange;
  budgetMin?: number;
  budgetMax?: number;
  // Optional demographics (only sent if user consents)
  demographicsConsent: boolean;
  genderIdentity?: string;
  race?: string;
  ethnicity?: string;
}

/**
 * Brand interest form payload.
 * Posted to POST /api/forms/brand.
 */
export interface BrandForm {
  name: string;
  email?: string;
  password?: string;
  logoUrl?: string;
  description?: string;
  industry?: string;
  campaignGoal?: string;
  targetAudience: string[];
  geographicFocus: string[]; // free-text / tags
  interestAreas: string[]; // tags
  interestFreeText?: string;
  values: string[];
  contractTypes: ContractType[];
  opportunityTypes: OpportunityType[];
  budgetMin?: number;
  budgetMax?: number;
}

// Re-export Prisma enums for convenience
export type { Role, IncomeRange, ContractType, OpportunityType };
