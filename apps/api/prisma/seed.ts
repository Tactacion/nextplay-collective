import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';
import { recomputeAll } from '../src/matching/service';

const prisma = new PrismaClient();

const SALT_ROUNDS = 10;

async function main() {
  console.log('🌱 Seeding NextPlay Collective...');

  // Clear existing data in dependency order
  console.log('  Clearing existing data...');
  await prisma.match.deleteMany({});
  await prisma.campaign.deleteMany({});
  await prisma.interestSubmission.deleteMany({});
  await prisma.athleteProfile.deleteMany({});
  await prisma.brandProfile.deleteMany({});
  await prisma.user.deleteMany({});

  // Create demo users
  console.log('  Creating demo users...');
  const athleteUser = await prisma.user.create({
    data: {
      email: 'athlete@demo.com',
      passwordHash: await hash('password123', SALT_ROUNDS),
      role: 'ATHLETE',
    },
  });

  const brandUser = await prisma.user.create({
    data: {
      email: 'brand@demo.com',
      passwordHash: await hash('password123', SALT_ROUNDS),
      role: 'BRAND',
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@demo.com',
      passwordHash: await hash('password123', SALT_ROUNDS),
      role: 'ADMIN',
    },
  });

  // Create athletes
  console.log('  Creating athlete profiles...');
  const athleteData = [
      {
        userId: athleteUser.id,
        name: 'Alex Thompson',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        bio: 'College basketball player from the Midwest',
        school: 'State University',
        sports: ['basketball'],
        degrees: ['Business Administration'],
        values: ['community', 'health', 'excellence'],
        geographicFocus: ['chicago', 'midwest'],
        targetAudience: ['gen-z fitness fans', 'athletes'],
        contractTypes: ['ONE_OFF', 'SHORT_TERM'],
        opportunityTypes: ['SOCIAL_POST', 'PRODUCT_SEEDING', 'BRAND_AMBASSADOR'],
        audienceFit: 78,
        followers: 125000,
        engagementRate: 5.2,
        budgetMin: 5000,
        budgetMax: 30000,
        demographicsConsent: false,
      },
      {
        name: 'Jordan Chen',
        photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        bio: 'D1 football player, tight end',
        school: 'Tech Institute',
        sports: ['football'],
        degrees: ['Sports Management'],
        values: ['performance', 'innovation'],
        geographicFocus: ['california', 'los angeles'],
        targetAudience: ['college athletes', 'fitness enthusiasts'],
        contractTypes: ['SHORT_TERM', 'LONG_TERM'],
        opportunityTypes: ['PRODUCT_SEEDING', 'EVENT_APPEARANCE'],
        audienceFit: 72,
        followers: 89500,
        engagementRate: 4.1,
        budgetMin: 8000,
        budgetMax: 50000,
        demographicsConsent: false,
      },
      {
        name: 'Taylor Williams',
        photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
        bio: 'NCAA soccer champion, attacking midfielder',
        school: 'University of Excellence',
        sports: ['soccer'],
        degrees: ['International Business'],
        values: ['teamwork', 'sustainability', 'health'],
        geographicFocus: ['northeast', 'new york'],
        targetAudience: ['young professionals', 'sports fans'],
        contractTypes: ['ONE_OFF', 'SHORT_TERM'],
        opportunityTypes: ['SOCIAL_POST', 'CONTENT_SERIES'],
        audienceFit: 65,
        followers: 67000,
        engagementRate: 6.8,
        budgetMin: 3000,
        budgetMax: 20000,
        demographicsConsent: false,
      },
      {
        name: 'Casey Rodriguez',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        bio: 'Track and field sprinter, rising star',
        school: 'State Olympic Training',
        sports: ['track', 'athletics'],
        degrees: ['Kinesiology'],
        values: ['dedication', 'health', 'excellence'],
        geographicFocus: ['texas', 'houston'],
        targetAudience: ['athletes', 'fitness enthusiasts', 'young adults'],
        contractTypes: ['SHORT_TERM', 'AMBASSADOR'],
        opportunityTypes: ['BRAND_AMBASSADOR', 'SOCIAL_POST'],
        audienceFit: 81,
        followers: 98000,
        engagementRate: 7.2,
        budgetMin: 6000,
        budgetMax: 35000,
        demographicsConsent: false,
      },
      {
        name: 'Morgan Lee',
        photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        bio: 'Collegiate volleyball, setter position',
        school: 'Pacific University',
        sports: ['volleyball'],
        degrees: ['Communications'],
        values: ['teamwork', 'empowerment'],
        geographicFocus: ['california', 'pacific'],
        targetAudience: ['college athletes', 'young women'],
        contractTypes: ['ONE_OFF', 'SHORT_TERM'],
        opportunityTypes: ['PRODUCT_SEEDING', 'CONTENT_SERIES'],
        audienceFit: 70,
        followers: 54000,
        engagementRate: 5.9,
        budgetMin: 2500,
        budgetMax: 18000,
        demographicsConsent: false,
      },
      {
        name: 'Derek Jackson',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        bio: 'Tennis player, ATP aspirant',
        school: 'Elite Academy',
        sports: ['tennis'],
        degrees: ['Sports Science'],
        values: ['excellence', 'dedication', 'innovation'],
        geographicFocus: ['florida', 'miami'],
        targetAudience: ['luxury brands', 'affluent audience'],
        contractTypes: ['LONG_TERM', 'AMBASSADOR'],
        opportunityTypes: ['EVENT_APPEARANCE', 'BRAND_AMBASSADOR'],
        audienceFit: 75,
        followers: 45000,
        engagementRate: 3.8,
        budgetMin: 10000,
        budgetMax: 75000,
        demographicsConsent: false,
      },
      {
        name: 'Sasha Petrov',
        photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
        bio: 'Gymnast, NCAA champion',
        school: 'National University',
        sports: ['gymnastics'],
        degrees: ['Exercise Science'],
        values: ['health', 'empowerment', 'excellence'],
        geographicFocus: ['midwest'],
        targetAudience: ['gen-z', 'young athletes', 'fitness community'],
        contractTypes: ['SHORT_TERM', 'ONE_OFF'],
        opportunityTypes: ['SOCIAL_POST', 'BRAND_AMBASSADOR'],
        audienceFit: 84,
        followers: 234000,
        engagementRate: 8.9,
        budgetMin: 15000,
        budgetMax: 100000,
        demographicsConsent: false,
      },
      {
        name: 'Aisha Mohammed',
        photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        bio: 'Swimming olympian, multiple records',
        school: 'Olympic Training Center',
        sports: ['swimming'],
        degrees: ['Business'],
        values: ['excellence', 'health', 'community'],
        geographicFocus: ['national', 'california'],
        targetAudience: ['athletes', 'health-conscious', 'youth'],
        contractTypes: ['LONG_TERM', 'AMBASSADOR'],
        opportunityTypes: ['BRAND_AMBASSADOR', 'CONTENT_SERIES', 'EVENT_APPEARANCE'],
        audienceFit: 88,
        followers: 567000,
        engagementRate: 9.1,
        budgetMin: 50000,
        budgetMax: 500000,
        demographicsConsent: false,
      },
      {
        name: 'Marcus Thompson',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        bio: 'College golf champion, pro aspirant',
        school: 'Elite Golf Academy',
        sports: ['golf'],
        degrees: ['Finance'],
        values: ['excellence', 'luxury', 'tradition'],
        geographicFocus: ['georgia', 'atlanta'],
        targetAudience: ['affluent golfers', 'professionals'],
        contractTypes: ['LONG_TERM', 'AMBASSADOR'],
        opportunityTypes: ['EVENT_APPEARANCE', 'BRAND_AMBASSADOR'],
        audienceFit: 72,
        followers: 32000,
        engagementRate: 4.2,
        budgetMin: 25000,
        budgetMax: 200000,
        demographicsConsent: false,
      },
      {
        name: 'Zara Khan',
        photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
        bio: 'College lacrosse, attacker',
        school: 'Northeast University',
        sports: ['lacrosse'],
        degrees: ['Marketing'],
        values: ['teamwork', 'community', 'empowerment'],
        geographicFocus: ['northeast', 'new england'],
        targetAudience: ['college athletes', 'young women', 'fitness'],
        contractTypes: ['SHORT_TERM', 'ONE_OFF'],
        opportunityTypes: ['SOCIAL_POST', 'PRODUCT_SEEDING'],
        audienceFit: 68,
        followers: 43000,
        engagementRate: 5.5,
        budgetMin: 3000,
        budgetMax: 25000,
        demographicsConsent: false,
      },
      {
        name: 'Blake Anderson',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        bio: 'Rugby player, emerging pro',
        school: 'Rugby Academy',
        sports: ['rugby'],
        degrees: ['Sports Management'],
        values: ['toughness', 'community', 'excellence'],
        geographicFocus: ['california'],
        targetAudience: ['sports enthusiasts', 'young men'],
        contractTypes: ['SHORT_TERM', 'LONG_TERM'],
        opportunityTypes: ['PRODUCT_SEEDING', 'CONTENT_SERIES'],
        audienceFit: 62,
        followers: 28000,
        engagementRate: 4.9,
        budgetMin: 4000,
        budgetMax: 30000,
        demographicsConsent: false,
      },
      {
        name: 'Iris Zhang',
        photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        bio: 'Badminton champion, international level',
        school: 'International Sports Center',
        sports: ['badminton'],
        degrees: ['Sports Science'],
        values: ['precision', 'discipline', 'health'],
        geographicFocus: ['california', 'national'],
        targetAudience: ['international audience', 'fitness', 'athletes'],
        contractTypes: ['SHORT_TERM', 'AMBASSADOR'],
        opportunityTypes: ['SOCIAL_POST', 'BRAND_AMBASSADOR'],
        audienceFit: 70,
        followers: 56000,
        engagementRate: 6.1,
        budgetMin: 5000,
        budgetMax: 40000,
        demographicsConsent: false,
      },
      {
        name: 'Dakota Price',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        bio: 'Wrestling NCAA champion',
        school: 'Wrestling Institute',
        sports: ['wrestling'],
        degrees: ['Exercise Science'],
        values: ['toughness', 'dedication', 'excellence'],
        geographicFocus: ['midwest', 'iowa'],
        targetAudience: ['athletes', 'combat sports fans'],
        contractTypes: ['SHORT_TERM', 'ONE_OFF'],
        opportunityTypes: ['PRODUCT_SEEDING', 'SOCIAL_POST'],
        audienceFit: 65,
        followers: 22000,
        engagementRate: 4.3,
        budgetMin: 2000,
        budgetMax: 15000,
        demographicsConsent: false,
      },
    ];
  const athletes: any[] = [];
  for (const d of athleteData) athletes.push(await prisma.athleteProfile.create({ data: d as any }));

  console.log(`  ✓ Created ${athletes.length} athletes`);

  // Create brands
  console.log('  Creating brand profiles...');
  const brandData = [
      {
        userId: brandUser.id,
        name: 'FitPulse Nutrition',
        logoUrl: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891',
        description: 'Premium DTC nutrition and supplements for athletes',
        industry: 'Health & Wellness',
        campaignGoal: 'Brand awareness and conversion',
        targetAudience: ['gen-z fitness fans', 'athletes', 'health enthusiasts'],
        geographicFocus: ['national', 'online'],
        interestAreas: ['fitness', 'nutrition', 'health', 'athletics'],
        values: ['health', 'performance', 'excellence'],
        contractTypes: ['ONE_OFF', 'SHORT_TERM', 'AFFILIATE'],
        opportunityTypes: ['SOCIAL_POST', 'PRODUCT_SEEDING', 'CONTENT_SERIES'],
        budgetMin: 2000,
        budgetMax: 50000,
      },
      {
        name: 'ThreadWear Co',
        logoUrl: 'https://images.unsplash.com/photo-1591047990852-26d08d5c5b41',
        description: 'Sustainable athletic apparel for college athletes',
        industry: 'Apparel & Fashion',
        campaignGoal: 'Student brand loyalty',
        targetAudience: ['college athletes', 'young adults', 'athletes'],
        geographicFocus: ['midwest', 'northeast'],
        interestAreas: ['apparel', 'sports', 'sustainability'],
        values: ['sustainability', 'quality', 'community'],
        contractTypes: ['SHORT_TERM', 'LONG_TERM'],
        opportunityTypes: ['PRODUCT_SEEDING', 'SOCIAL_POST'],
        budgetMin: 1500,
        budgetMax: 25000,
      },
      {
        name: 'FinFlow App',
        logoUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
        description: 'Fintech app for college budgeting and investing',
        industry: 'Financial Services',
        campaignGoal: 'User acquisition',
        targetAudience: ['college athletes', 'gen-z', 'young professionals'],
        geographicFocus: ['national', 'online'],
        interestAreas: ['finance', 'technology', 'fintech'],
        values: ['innovation', 'empowerment', 'education'],
        contractTypes: ['ONE_OFF', 'AFFILIATE'],
        opportunityTypes: ['SOCIAL_POST', 'PRODUCT_SEEDING'],
        budgetMin: 3000,
        budgetMax: 40000,
      },
      {
        name: 'The Grind Cafe',
        logoUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24',
        description: 'Regional coffee chain focused on student athletes',
        industry: 'Food & Beverage',
        campaignGoal: 'Local brand awareness',
        targetAudience: ['college students', 'athletes', 'young adults'],
        geographicFocus: ['chicago', 'midwest'],
        interestAreas: ['food', 'coffee', 'community'],
        values: ['community', 'quality', 'local'],
        contractTypes: ['SHORT_TERM', 'LONG_TERM'],
        opportunityTypes: ['SOCIAL_POST', 'EVENT_APPEARANCE', 'PRODUCT_SEEDING'],
        budgetMin: 1000,
        budgetMax: 15000,
      },
      {
        name: 'EcoGear Athletics',
        logoUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
        description: 'Eco-friendly sports equipment and apparel',
        industry: 'Sports Equipment',
        campaignGoal: 'Environmental advocacy and sales',
        targetAudience: ['environmentally conscious athletes', 'youth'],
        geographicFocus: ['california', 'pacific'],
        interestAreas: ['sustainability', 'sports', 'outdoor'],
        values: ['sustainability', 'health', 'community'],
        contractTypes: ['SHORT_TERM', 'LONG_TERM'],
        opportunityTypes: ['BRAND_AMBASSADOR', 'CONTENT_SERIES'],
        budgetMin: 5000,
        budgetMax: 60000,
      },
      {
        name: 'PlayZone Gaming',
        logoUrl: 'https://images.unsplash.com/photo-1538481143081-267382cc4a5f',
        description: 'Gaming and esports brand sponsorships',
        industry: 'Entertainment & Gaming',
        campaignGoal: 'Esports audience engagement',
        targetAudience: ['gamers', 'gen-z', 'esports fans'],
        geographicFocus: ['national', 'online'],
        interestAreas: ['gaming', 'esports', 'technology'],
        values: ['innovation', 'community', 'fun'],
        contractTypes: ['AFFILIATE', 'SHORT_TERM'],
        opportunityTypes: ['SOCIAL_POST', 'CONTENT_SERIES'],
        budgetMin: 2000,
        budgetMax: 35000,
      },
      {
        name: 'BeautyBlend Cosmetics',
        logoUrl: 'https://images.unsplash.com/photo-1596462502278-af0a1e43f0e7',
        description: 'Inclusive beauty and cosmetics for athletes',
        industry: 'Beauty & Cosmetics',
        campaignGoal: 'Brand positioning and influencer partnerships',
        targetAudience: ['young women', 'athletes', 'gen-z'],
        geographicFocus: ['national', 'online'],
        interestAreas: ['beauty', 'cosmetics', 'wellness'],
        values: ['inclusion', 'empowerment', 'health'],
        contractTypes: ['SHORT_TERM', 'LONG_TERM'],
        opportunityTypes: ['SOCIAL_POST', 'PRODUCT_SEEDING', 'CONTENT_SERIES'],
        budgetMin: 4000,
        budgetMax: 80000,
      },
      {
        name: 'PowerDrink Beverages',
        logoUrl: 'https://images.unsplash.com/photo-1608270861620-7291c3c05a60',
        description: 'Sports drink brand for athlete endorsements',
        industry: 'Beverage',
        campaignGoal: 'College athlete market penetration',
        targetAudience: ['athletes', 'fitness enthusiasts', 'college students'],
        geographicFocus: ['national'],
        interestAreas: ['beverages', 'sports', 'fitness'],
        values: ['performance', 'health', 'excellence'],
        contractTypes: ['ONE_OFF', 'SHORT_TERM', 'AMBASSADOR'],
        opportunityTypes: ['SOCIAL_POST', 'BRAND_AMBASSADOR', 'PRODUCT_SEEDING'],
        budgetMin: 3000,
        budgetMax: 100000,
      },
      {
        name: 'LearnHub EdTech',
        logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f70991ca0',
        description: 'Educational technology for student-athletes',
        industry: 'Education Technology',
        campaignGoal: 'Student user acquisition',
        targetAudience: ['college athletes', 'students', 'young professionals'],
        geographicFocus: ['national', 'online'],
        interestAreas: ['education', 'technology', 'learning'],
        values: ['education', 'empowerment', 'innovation'],
        contractTypes: ['SHORT_TERM', 'AFFILIATE'],
        opportunityTypes: ['SOCIAL_POST', 'CONTENT_SERIES'],
        budgetMin: 2500,
        budgetMax: 45000,
      },
    ];
  const brands: any[] = [];
  for (const d of brandData) brands.push(await prisma.brandProfile.create({ data: d as any }));

  console.log(`  ✓ Created ${brands.length} brands`);

  // Create campaigns
  console.log('  Creating campaigns...');
  const campaigns = await prisma.campaign.createMany({
    data: [
      {
        brandId: brands[0].id,
        athleteId: athletes[0].id,
        name: 'Basketball Influencer Campaign',
        status: 'ACTIVE',
        budget: 15000,
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-03-15'),
        notes: 'Product seeding and social content from college basketball player',
      },
      {
        brandId: brands[1].id,
        name: 'Midwest Athlete Collective',
        status: 'DRAFT',
        budget: 25000,
        startDate: new Date('2024-02-01'),
        notes: 'Multi-athlete apparel partnership for spring campaign',
      },
      {
        brandId: brands[2].id,
        athleteId: athletes[1].id,
        name: 'FinFlow College Launch',
        status: 'ACTIVE',
        budget: 20000,
        startDate: new Date('2024-01-01'),
        notes: 'Affiliate partnership with football athlete for app promotion',
      },
      {
        brandId: brands[3].id,
        athleteId: athletes[2].id,
        name: 'Midwest Coffee Activation',
        status: 'COMPLETED',
        budget: 8000,
        startDate: new Date('2023-11-01'),
        endDate: new Date('2023-12-31'),
        notes: 'Event appearances and social posts',
      },
      {
        brandId: brands[4].id,
        athleteId: athletes[7].id,
        name: 'Olympic Ambassador Program',
        status: 'ACTIVE',
        budget: 50000,
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-12-31'),
        notes: 'Year-long brand ambassador partnership',
      },
    ],
  });

  console.log(`  ✓ Created ${campaigns.length} campaigns`);

  // Record interest submissions
  console.log('  Recording interest submissions...');
  await prisma.interestSubmission.createMany({
    data: [
      {
        type: 'ATHLETE',
        payload: {
          name: 'Alex Thompson',
          email: 'athlete@demo.com',
          sports: ['basketball'],
        },
      },
      {
        type: 'BRAND',
        payload: {
          name: 'FitPulse Nutrition',
          email: 'brand@demo.com',
          industry: 'Health & Wellness',
        },
      },
    ],
  });

  console.log('  ✓ Recorded interest submissions');

  // Recompute all matches
  console.log('  Computing matches...');
  const matchCount = await recomputeAll();
  console.log(`  ✓ Computed and persisted ${matchCount} matches`);

  console.log('\n✅ Seed complete!');
  console.log('  Demo accounts:');
  console.log('    Athlete: athlete@demo.com / password123');
  console.log('    Brand: brand@demo.com / password123');
  console.log('    Admin: admin@demo.com / password123');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
