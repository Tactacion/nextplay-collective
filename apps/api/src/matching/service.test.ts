import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { getMatchesForAthlete, getMatchesForBrand } from './service';

type MatchDb = NonNullable<Parameters<typeof getMatchesForAthlete>[1]>;
const shared = {
  targetAudience: ['fitness fans'], geographicFocus: ['Wisconsin'], values: ['community'],
  contractTypes: ['ONE_OFF'], opportunityTypes: ['SOCIAL_POST'],
};
const athlete = { ...shared, id: 'athlete', name: 'Athlete', sports: ['basketball'], audienceFit: 75, budgetMin: 1000, budgetMax: 2000 };
const brand = { ...shared, id: 'brand', name: 'Brand', interestAreas: ['basketball'], budgetMin: 1000, budgetMax: 2000 };

test('athlete read re-evaluates a changed brand budget and never writes matches', async () => {
  const currentBrand = { ...brand };
  let queries = 0;
  const db = {
    athleteProfile: { findUnique: async () => athlete },
    brandProfile: { findMany: async (args: unknown) => {
      queries++;
      assert.deepEqual(args, { where: { AND: [
        { OR: [{ budgetMax: null }, { budgetMax: { gte: 1000 } }] },
        { OR: [{ budgetMin: null }, { budgetMin: { lte: 2000 } }] },
      ] } });
      // Deliberately return the disjoint row as well: scoring must independently
      // reject it, even if a candidate source returns a stale/unfiltered result.
      return [currentBrand];
    } },
    match: { findMany: async () => { throw Error('read must not use stale persisted scores'); }, upsert: async () => { throw Error('read must not write'); } },
  } as unknown as MatchDb;
  const before = await getMatchesForAthlete(athlete.id, db);
  assert.equal(before.length, 1);
  currentBrand.budgetMin = 100;
  currentBrand.budgetMax = 500;
  assert.deepEqual(await getMatchesForAthlete(athlete.id, db), []);
  assert.equal(queries, 2);
});

test('brand read retains unknown budgets, excludes explicit zero ceilings and does not write', async () => {
  const currentAthlete = { ...athlete, budgetMin: null, budgetMax: null };
  const db = {
    brandProfile: { findUnique: async () => brand },
    athleteProfile: { findMany: async () => [currentAthlete, { ...athlete, id: 'zero', budgetMin: 0, budgetMax: 0 }] },
    match: { findMany: async () => { throw Error('read must not use persisted scores'); }, upsert: async () => { throw Error('read must not write'); } },
  } as unknown as MatchDb;
  const result = await getMatchesForBrand(brand.id, db);
  assert.equal(result.length, 1);
  assert.equal(result[0].athlete?.id, athlete.id);
  assert.match(result[0].explanation, /budget compatibility is unconfirmed/i);
});
