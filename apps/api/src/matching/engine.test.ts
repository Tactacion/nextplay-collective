import { test } from 'node:test';
import * as assert from 'node:assert';
import { scoreMatch, explainMatch } from './engine';
import { AthleteProfile, BrandProfile } from '@prisma/client';

// Mock athlete profile
const mockAthlete = (overrides?: Partial<AthleteProfile>): AthleteProfile => ({
  id: 'athlete-1',
  userId: null,
  name: 'Alex Champion',
  photoUrl: 'https://example.com/photo.jpg',
  bio: 'College basketball player',
  school: 'State University',
  sports: ['basketball'],
  degrees: ['Business'],
  values: ['community', 'health'],
  geographicFocus: ['midwest', 'chicago'],
  targetAudience: ['gen-z fitness fans'],
  contractTypes: ['ONE_OFF', 'SHORT_TERM'],
  opportunityTypes: ['SOCIAL_POST', 'PRODUCT_SEEDING'],
  audienceFit: 75,
  followers: 50000,
  engagementRate: 4.5,
  incomeRange: null,
  budgetMin: 5000,
  budgetMax: 25000,
  demographicsConsent: false,
  genderIdentityEnc: null,
  raceEnc: null,
  ethnicityEnc: null,
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

// Mock brand profile
const mockBrand = (overrides?: Partial<BrandProfile>): BrandProfile => ({
  id: 'brand-1',
  userId: null,
  name: 'FitGear Co',
  logoUrl: 'https://example.com/logo.png',
  description: 'Premium fitness apparel',
  industry: 'Apparel',
  campaignGoal: 'Brand awareness',
  targetAudience: ['gen-z fitness fans'],
  geographicFocus: ['midwest'],
  interestAreas: ['basketball', 'wellness'],
  interestFreeText: 'Sports and fitness',
  values: ['community', 'sustainability'],
  contractTypes: ['ONE_OFF', 'SHORT_TERM'],
  opportunityTypes: ['SOCIAL_POST', 'PRODUCT_SEEDING'],
  budgetMin: 3000,
  budgetMax: 30000,
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

test('Perfect overlap yields high score', () => {
  const athlete = mockAthlete({
    targetAudience: ['fitness fans', 'athletes'],
    sports: ['basketball'],
    geographicFocus: ['midwest'],
    values: ['health', 'community'],
    budgetMin: 5000,
    budgetMax: 25000,
  });

  const brand = mockBrand({
    targetAudience: ['fitness fans', 'athletes'],
    interestAreas: ['basketball'],
    geographicFocus: ['midwest'],
    values: ['health', 'community'],
    budgetMin: 3000,
    budgetMax: 30000,
  });

  const result = scoreMatch(athlete, brand);
  assert.ok(result.score >= 80, `Expected score >= 80, got ${result.score}`);
  assert.ok(result.breakdown.audienceFit >= 75, 'Audience fit should be high');
  assert.ok(result.breakdown.geography >= 80, 'Geography should match well');
});

test('Disjoint profiles yield low score', () => {
  const athlete = mockAthlete({
    targetAudience: ['luxury fashion'],
    sports: ['tennis'],
    geographicFocus: ['california'],
    values: ['exclusivity'],
    budgetMin: 100000,
    budgetMax: 500000,
  });

  const brand = mockBrand({
    targetAudience: ['budget-conscious users'],
    interestAreas: ['gaming', 'esports'],
    geographicFocus: ['northeast'],
    values: ['accessibility'],
    budgetMin: 500,
    budgetMax: 5000,
  });

  const result = scoreMatch(athlete, brand);
  assert.ok(result.score < 40, `Expected score < 40, got ${result.score}`);
});

test('Geography wildcard: brand with empty geo = 70', () => {
  const athlete = mockAthlete({
    geographicFocus: ['chicago'],
  });

  const brand = mockBrand({
    geographicFocus: [], // empty = national/online
  });

  const result = scoreMatch(athlete, brand);
  assert.strictEqual(result.breakdown.geography, 70, 'Empty brand geo should score 70');
});

test('Geography wildcard: brand with "national"', () => {
  const athlete = mockAthlete({
    geographicFocus: ['chicago'],
  });

  const brand = mockBrand({
    geographicFocus: ['national'],
  });

  const result = scoreMatch(athlete, brand);
  assert.strictEqual(result.breakdown.geography, 70, '"national" brand geo should score 70');
});

test('Geography wildcard: brand with "online"', () => {
  const athlete = mockAthlete({
    geographicFocus: ['chicago'],
  });

  const brand = mockBrand({
    geographicFocus: ['online'],
  });

  const result = scoreMatch(athlete, brand);
  assert.strictEqual(result.breakdown.geography, 70, '"online" brand geo should score 70');
});

test('Budget overlap: ranges overlap = 100', () => {
  const athlete = mockAthlete({
    budgetMin: 10000,
    budgetMax: 20000,
  });

  const brand = mockBrand({
    budgetMin: 5000,
    budgetMax: 25000,
  });

  const result = scoreMatch(athlete, brand);
  assert.strictEqual(result.breakdown.budget, 100, 'Overlapping budget ranges should score 100');
});

test('Budget overlap: adjacent/partial ranges', () => {
  const athlete = mockAthlete({
    budgetMin: 20000,
    budgetMax: 30000,
  });

  const brand = mockBrand({
    budgetMin: 5000,
    budgetMax: 25000,
  });

  const result = scoreMatch(athlete, brand);
  // This range actually overlaps at 20000-25000, so it gets 100
  assert.strictEqual(result.breakdown.budget, 100,
    `Expected budget 100 for overlapping ranges, got ${result.breakdown.budget}`);
});

test('Budget overlap: disjoint is ineligible', () => {
  const athlete = mockAthlete({
    budgetMin: 100000,
    budgetMax: 200000,
  });

  const brand = mockBrand({
    budgetMin: 1000,
    budgetMax: 5000,
  });

  const result = scoreMatch(athlete, brand);
  assert.strictEqual(result.breakdown.budget, 0, 'Disjoint budget ranges are incompatible');
  assert.strictEqual(result.score, 0, 'Other criteria cannot override incompatible budgets');
});

test('Budget: missing range = 50 (neutral)', () => {
  const athlete = mockAthlete({
    budgetMin: null,
    budgetMax: null,
  });

  const brand = mockBrand({
    budgetMin: 5000,
    budgetMax: 25000,
  });

  const result = scoreMatch(athlete, brand);
  assert.strictEqual(result.breakdown.budget, 50, 'Missing athlete budget should score 50');
});

test('Explanation mentions top criterion', () => {
  const athlete = mockAthlete({
    targetAudience: ['fitness fans'],
    sports: ['basketball'],
    geographicFocus: ['midwest'],
    values: ['health'],
  });

  const brand = mockBrand({
    targetAudience: ['fitness fans'],
    interestAreas: ['basketball'],
    geographicFocus: ['midwest'],
    values: ['health'],
  });

  const result = scoreMatch(athlete, brand);
  const explanation = explainMatch(athlete, brand, result.breakdown);

  assert.ok(explanation.length > 0, 'Explanation should not be empty');
  assert.ok(explanation.includes('Strong') || explanation.includes('Good') || explanation.includes('Potential'),
    'Explanation should use trust-building language');
});

test('Case-insensitive tag matching', () => {
  const athlete = mockAthlete({
    geographicFocus: ['Chicago', 'MIDWEST'],
  });

  const brand = mockBrand({
    geographicFocus: ['chicago', 'midwest'],
  });

  const result = scoreMatch(athlete, brand);
  assert.strictEqual(result.breakdown.geography, 100, 'Case-insensitive tags should match perfectly');
});

test('Explanation includes detail about top criterion (audience fit)', () => {
  const athlete = mockAthlete({
    targetAudience: ['gen-z athletes'],
  });

  const brand = mockBrand({
    targetAudience: ['gen-z athletes'],
  });

  const result = scoreMatch(athlete, brand);
  const explanation = explainMatch(athlete, brand, result.breakdown);

  assert.ok(explanation.includes('audience') || explanation.includes('target'),
    'Explanation should mention audience fit detail');
});

test('Explanation includes trust-building language', () => {
  const athlete = mockAthlete({
    sports: ['basketball'],
  });

  const brand = mockBrand({
    interestAreas: ['basketball'],
  });

  const result = scoreMatch(athlete, brand);
  const explanation = explainMatch(athlete, brand, result.breakdown);

  // Check for trust-building language or mention of alignment
  assert.ok(
    explanation.includes('Strong') ||
    explanation.includes('Good') ||
    explanation.includes('Potential') ||
    explanation.includes('match') ||
    explanation.includes('partnership'),
    `Explanation should use friendly language: ${explanation}`
  );
});
