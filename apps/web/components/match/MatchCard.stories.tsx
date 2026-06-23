import type { Meta, StoryObj } from '@storybook/react';
import { MatchCard } from './MatchCard';
import type { MatchView } from '@/lib/types';

/**
 * MatchCard — 3D flip card showing rule-based match score + explanation
 *
 * Features:
 *   - Front: Profile photo/logo, name, stats (followers/engagement for athletes, budget/industry for brands)
 *   - Back: "Why this matched" explanation + score breakdown (6 criteria)
 *   - Interaction: Click or press Enter/Space to flip (3D rotateY)
 *   - Accessibility: aria-pressed, keyboard nav, respects prefers-reduced-motion
 *
 * Use for: Match list in dashboards, search results, athlete/brand discovery
 */

const meta = {
  title: 'Components/Match/MatchCard',
  component: MatchCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MatchCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Sample Athlete Profile (for brand matches)
 */
const sampleAthleteMatch: MatchView = {
  id: 'match-001',
  score: 86,
  explanation:
    'Strong fit — you both target Gen-Z fitness fans in the Midwest and share a focus on community & wellness.',
  breakdown: {
    audienceFit: 95,
    sport: 80,
    geography: 100,
    values: 80,
    budget: 70,
    opportunity: 75,
  },
  athlete: {
    id: 'athlete-123',
    name: 'Jordan Rivera',
    photoUrl: 'https://api.placeholder.com/200/200?text=JR',
    sports: ['Basketball', 'Track & Field'],
    followers: 50000,
    engagementRate: 4.2,
    geographicFocus: ['Midwest', 'Online'],
    values: ['Community', 'Wellness', 'Sustainability'],
  },
};

/**
 * Sample Brand Profile (for athlete matches)
 */
const sampleBrandMatch: MatchView = {
  id: 'match-002',
  score: 78,
  explanation:
    'Good alignment — your target audience overlaps with this outdoor gear brand, and you share values around sustainability and adventure.',
  breakdown: {
    audienceFit: 85,
    sport: 75,
    geography: 70,
    values: 80,
    budget: 60,
    opportunity: 70,
  },
  brand: {
    id: 'brand-456',
    name: 'OutdoorCo',
    logoUrl: 'https://api.placeholder.com/200/200?text=OC',
    industry: 'Outdoor Apparel',
    geographicFocus: ['National'],
    values: ['Sustainability', 'Adventure', 'Community'],
    budgetMin: 10000,
    budgetMax: 50000,
  },
};

/**
 * Athlete Match Card (High Score)
 * Shows a very strong match (86/100)
 */
export const AthleteMatchHighScore: Story = {
  args: {
    match: sampleAthleteMatch,
  },
};

/**
 * Brand Match Card (Medium Score)
 * Shows a good match (78/100)
 */
export const BrandMatchMediumScore: Story = {
  args: {
    match: sampleBrandMatch,
  },
};

/**
 * Low Score Match (40/100)
 * Shows limited alignment
 */
export const LowScoreMatch: Story = {
  args: {
    match: {
      id: 'match-003',
      score: 40,
      explanation:
        'Limited fit — while you both have some audience overlap, your sport focuses and values differ significantly.',
      breakdown: {
        audienceFit: 45,
        sport: 30,
        geography: 50,
        values: 35,
        budget: 40,
        opportunity: 50,
      },
      athlete: {
        id: 'athlete-789',
        name: 'Alex Chen',
        photoUrl: 'https://api.placeholder.com/200/200?text=AC',
        sports: ['Swimming'],
        followers: 15000,
        engagementRate: 2.1,
        geographicFocus: ['Northeast'],
        values: ['Education', 'Innovation'],
      },
    },
  },
};

/**
 * Perfect Match (100/100)
 * Maximum alignment on all criteria
 */
export const PerfectMatch: Story = {
  args: {
    match: {
      id: 'match-004',
      score: 100,
      explanation:
        'Perfect fit — your audiences are identical, you share all key values, and budget ranges align perfectly.',
      breakdown: {
        audienceFit: 100,
        sport: 100,
        geography: 100,
        values: 100,
        budget: 100,
        opportunity: 100,
      },
      athlete: {
        id: 'athlete-golden',
        name: 'Sam Thompson',
        photoUrl: 'https://api.placeholder.com/200/200?text=ST',
        sports: ['Volleyball', 'Basketball'],
        followers: 250000,
        engagementRate: 8.5,
        geographicFocus: ['Midwest', 'National'],
        values: ['Sustainability', 'Community', 'Diversity', 'Innovation'],
      },
    },
  },
};

/**
 * Athlete Match with Missing Photo
 * Shows fallback to initial when photo URL is unavailable
 */
export const MissingAthletePhoto: Story = {
  args: {
    match: {
      ...sampleAthleteMatch,
      athlete: {
        ...sampleAthleteMatch.athlete!,
        photoUrl: undefined,
      },
    },
  },
};

/**
 * Brand Match with Missing Logo
 * Shows fallback initial
 */
export const MissingBrandLogo: Story = {
  args: {
    match: {
      ...sampleBrandMatch,
      brand: {
        ...sampleBrandMatch.brand!,
        logoUrl: undefined,
      },
    },
  },
};

/**
 * Grid Layout (Multiple Cards)
 * Shows how cards look in a dashboard/search results grid
 */
export const MultipleCardsGrid: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
      <MatchCard match={sampleAthleteMatch} />
      <MatchCard match={sampleBrandMatch} />
      <MatchCard
        match={{
          id: 'match-005',
          score: 72,
          explanation:
            'Good match — shared values and audience overlap, though geographic focus differs slightly.',
          breakdown: {
            audienceFit: 75,
            sport: 70,
            geography: 60,
            values: 85,
            budget: 65,
            opportunity: 75,
          },
          athlete: {
            id: 'athlete-456',
            name: 'Taylor Hernandez',
            photoUrl: 'https://api.placeholder.com/200/200?text=TH',
            sports: ['Soccer'],
            followers: 80000,
            engagementRate: 5.8,
            geographicFocus: ['West Coast'],
            values: ['Sustainability', 'Diversity'],
          },
        }}
      />
    </div>
  ),
};

/**
 * Athlete Match with Top Sports and Values
 * Demonstrates the front side fully populated
 */
export const FullyPopulatedFront: Story = {
  args: {
    match: {
      ...sampleAthleteMatch,
      athlete: {
        ...sampleAthleteMatch.athlete!,
        sports: ['Basketball', 'Track & Field'],
        values: ['Community', 'Wellness', 'Sustainability'],
      },
    },
  },
};

/**
 * Score Color Examples
 * Shows different score ranges with color coding:
 *   - 80+: Volt (green)
 *   - 60-79: Azure (blue)
 *   - 40-59: Blaze (orange)
 *   - <40: Chalk-dim (gray)
 */
export const ScoreColorRange: Story = {
  render: () => (
    <div className="flex gap-6 flex-wrap">
      <MatchCard
        match={{
          ...sampleAthleteMatch,
          score: 95,
        }}
      />
      <MatchCard
        match={{
          ...sampleAthleteMatch,
          score: 70,
        }}
      />
      <MatchCard
        match={{
          ...sampleAthleteMatch,
          score: 50,
        }}
      />
      <MatchCard
        match={{
          ...sampleAthleteMatch,
          score: 25,
        }}
      />
    </div>
  ),
};

/**
 * Long Explanation Text
 * Shows how the card handles longer "why this matched" explanations
 */
export const LongExplanation: Story = {
  args: {
    match: {
      ...sampleAthleteMatch,
      explanation:
        'Exceptional fit — your Gen-Z fitness audience perfectly aligns with our target demographic. We both champion community wellness, sustainability in athletic wear, and authentic creator partnerships. Your engagement rate of 4.2% significantly exceeds industry benchmarks (2-3%), and your geographic focus in the Midwest matches our regional expansion strategy. Your preferred contract types (brand ambassador, content series) align with our campaign goals.',
    },
  },
};
