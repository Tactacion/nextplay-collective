import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { scoreMatch, explainMatch } from './engine';
import { scoreMatch as offlineScore, explainMatch as offlineExplain } from '../../../web/lib/offline/engine';

// The engines consume the same matching fields, despite different transport types.
const shared = {
  targetAudience: ['fitness fans'], geographicFocus: ['Wisconsin'], values: ['community'],
  contractTypes: ['ONE_OFF'], opportunityTypes: ['SOCIAL_POST'],
};
const athlete = { ...shared, id: 'a', name: 'Athlete', sports: ['basketball'], audienceFit: 75, budgetMin: 1000, budgetMax: 2000 };
const brand = { ...shared, id: 'b', name: 'Brand', interestAreas: ['basketball'], budgetMin: 1000, budgetMax: 2000 };
type Bounds = { budgetMin?: number | null; budgetMax?: number | null };

function check(a: Bounds, b: Bounds, expected: number) {
  const x = { ...athlete, ...a };
  const y = { ...brand, ...b };
  const apiA = x as unknown as Parameters<typeof scoreMatch>[0];
  const apiB = y as unknown as Parameters<typeof scoreMatch>[1];
  const webA = x as unknown as Parameters<typeof offlineScore>[0];
  const webB = y as unknown as Parameters<typeof offlineScore>[1];
  const api = scoreMatch(apiA, apiB);
  const web = offlineScore(webA, webB);
  assert.deepEqual(api, web, 'Backend and offline ranking must agree');
  assert.equal(api.breakdown.budget, expected);
  if (expected === 0) {
    assert.equal(api.score, 0, 'Incompatible budgets must never be recommended');
    assert.match(explainMatch(apiA, apiB, api.breakdown), /not eligible/i);
    assert.match(offlineExplain(webA, webB, web.breakdown), /not eligible/i);
  } else {
    assert.ok(api.score > 0, 'Potentially viable matches remain eligible');
  }
  if (expected === 50) {
    assert.match(explainMatch(apiA, apiB, api.breakdown), /budget compatibility is unconfirmed/i);
    assert.match(offlineExplain(webA, webB, web.breakdown), /budget compatibility is unconfirmed/i);
  }
}

test('perfectly aligned but unaffordable sponsorship is excluded', () => check({}, {budgetMin: 100, budgetMax: 900}, 0));
test('known floor versus known ceiling blocks even with other endpoints missing', () => check({budgetMax: null}, {budgetMin: null, budgetMax: 999}, 0));
test('explicit zero-dollar ceiling is not unlimited', () => check({}, {budgetMin: 0, budgetMax: 0}, 0));
test('zero-dollar ranges can overlap', () => check({budgetMin: 0, budgetMax: 0}, {budgetMin: 0, budgetMax: 0}, 100));
test('touching endpoints are eligible', () => check({}, {budgetMin: 2000, budgetMax: 3000}, 100));
test('overlapping complete ranges are eligible', () => check({}, {budgetMin: 1500, budgetMax: 2500}, 100));
test('missing bounds are unknown, not confirmed', () => check({}, {budgetMin: null, budgetMax: null}, 50));
test('partial overlapping bounds remain unconfirmed', () => check({}, {budgetMin: undefined, budgetMax: 3000}, 50));
test('inverted ranges are rejected', () => check({budgetMin: 2000, budgetMax: 1000}, {}, 0));
test('negative bounds are rejected', () => check({budgetMin: -1}, {}, 0));
test('nonfinite bounds are rejected', () => check({}, {budgetMax: NaN}, 0));
test('unaffordable brands cannot outrank an affordable alternative', () => {
  const a = athlete as unknown as Parameters<typeof scoreMatch>[0];
  const impossible = {...brand, budgetMin: 0, budgetMax: 999} as unknown as Parameters<typeof scoreMatch>[1];
  const viable = {...brand, targetAudience: [], values: [], interestAreas: ['tennis']} as unknown as Parameters<typeof scoreMatch>[1];
  assert.ok(scoreMatch(a, viable).score > scoreMatch(a, impossible).score);
});
