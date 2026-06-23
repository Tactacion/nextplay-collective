/**
 * NextPlay Collective — embedded offline dataset.
 * Snapshot of seeded athletes, brands, and campaigns so the app runs fully
 * client-side with no backend/database (static deploy on Vercel/Netlify).
 * Sensitive demographic fields are intentionally excluded.
 */
import type { AthleteProfile, BrandProfile, Campaign } from "../types";

export const SEED_ATHLETES: AthleteProfile[] = [
  {
    "id": "cmqr7yqxu000br7ibhtb2f0p9",
    "name": "Aisha Mohammed",
    "photoUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "bio": "Swimming olympian, multiple records",
    "school": "Olympic Training Center",
    "sports": [
      "swimming"
    ],
    "degrees": [
      "Business"
    ],
    "values": [
      "excellence",
      "health",
      "community"
    ],
    "geographicFocus": [
      "national",
      "california"
    ],
    "targetAudience": [
      "athletes",
      "health-conscious",
      "youth"
    ],
    "contractTypes": [
      "LONG_TERM",
      "AMBASSADOR"
    ],
    "opportunityTypes": [
      "BRAND_AMBASSADOR",
      "CONTENT_SERIES",
      "EVENT_APPEARANCE"
    ],
    "audienceFit": 88,
    "followers": 567000,
    "engagementRate": 9.1,
    "incomeRange": null,
    "budgetMin": 50000,
    "budgetMax": 500000,
    "createdAt": "2026-06-23T22:31:56.130Z",
    "updatedAt": "2026-06-23T22:31:56.130Z"
  },
  {
    "id": "cmqr7yqxu000ar7ibti9gpgja",
    "name": "Sasha Petrov",
    "photoUrl": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    "bio": "Gymnast, NCAA champion",
    "school": "National University",
    "sports": [
      "gymnastics"
    ],
    "degrees": [
      "Exercise Science"
    ],
    "values": [
      "health",
      "empowerment",
      "excellence"
    ],
    "geographicFocus": [
      "midwest"
    ],
    "targetAudience": [
      "gen-z",
      "young athletes",
      "fitness community"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "ONE_OFF"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "BRAND_AMBASSADOR"
    ],
    "audienceFit": 84,
    "followers": 234000,
    "engagementRate": 8.9,
    "incomeRange": null,
    "budgetMin": 15000,
    "budgetMax": 100000,
    "createdAt": "2026-06-23T22:31:56.130Z",
    "updatedAt": "2026-06-23T22:31:56.130Z"
  },
  {
    "id": "cmqr7yqxp0004r7ib0f1evh07",
    "name": "Alex Thompson",
    "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "bio": "College basketball player from the Midwest",
    "school": "State University",
    "sports": [
      "basketball"
    ],
    "degrees": [
      "Business Administration"
    ],
    "values": [
      "community",
      "health",
      "excellence"
    ],
    "geographicFocus": [
      "chicago",
      "midwest"
    ],
    "targetAudience": [
      "gen-z fitness fans",
      "athletes"
    ],
    "contractTypes": [
      "ONE_OFF",
      "SHORT_TERM"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "PRODUCT_SEEDING",
      "BRAND_AMBASSADOR"
    ],
    "audienceFit": 78,
    "followers": 125000,
    "engagementRate": 5.2,
    "incomeRange": null,
    "budgetMin": 5000,
    "budgetMax": 30000,
    "createdAt": "2026-06-23T22:31:56.125Z",
    "updatedAt": "2026-06-23T22:31:56.125Z"
  },
  {
    "id": "cmqr7yqxs0007r7ibn62yfuns",
    "name": "Casey Rodriguez",
    "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "bio": "Track and field sprinter, rising star",
    "school": "State Olympic Training",
    "sports": [
      "track",
      "athletics"
    ],
    "degrees": [
      "Kinesiology"
    ],
    "values": [
      "dedication",
      "health",
      "excellence"
    ],
    "geographicFocus": [
      "texas",
      "houston"
    ],
    "targetAudience": [
      "athletes",
      "fitness enthusiasts",
      "young adults"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "AMBASSADOR"
    ],
    "opportunityTypes": [
      "BRAND_AMBASSADOR",
      "SOCIAL_POST"
    ],
    "audienceFit": 81,
    "followers": 98000,
    "engagementRate": 7.2,
    "incomeRange": null,
    "budgetMin": 6000,
    "budgetMax": 35000,
    "createdAt": "2026-06-23T22:31:56.129Z",
    "updatedAt": "2026-06-23T22:31:56.129Z"
  },
  {
    "id": "cmqr7yqxq0005r7ibqf286efn",
    "name": "Jordan Chen",
    "photoUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "bio": "D1 football player, tight end",
    "school": "Tech Institute",
    "sports": [
      "football"
    ],
    "degrees": [
      "Sports Management"
    ],
    "values": [
      "performance",
      "innovation"
    ],
    "geographicFocus": [
      "california",
      "los angeles"
    ],
    "targetAudience": [
      "college athletes",
      "fitness enthusiasts"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "LONG_TERM"
    ],
    "opportunityTypes": [
      "PRODUCT_SEEDING",
      "EVENT_APPEARANCE"
    ],
    "audienceFit": 72,
    "followers": 89500,
    "engagementRate": 4.1,
    "incomeRange": null,
    "budgetMin": 8000,
    "budgetMax": 50000,
    "createdAt": "2026-06-23T22:31:56.127Z",
    "updatedAt": "2026-06-23T22:31:56.127Z"
  },
  {
    "id": "cmqr7yqxs0006r7ib7jzuhn1b",
    "name": "Taylor Williams",
    "photoUrl": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    "bio": "NCAA soccer champion, attacking midfielder",
    "school": "University of Excellence",
    "sports": [
      "soccer"
    ],
    "degrees": [
      "International Business"
    ],
    "values": [
      "teamwork",
      "sustainability",
      "health"
    ],
    "geographicFocus": [
      "northeast",
      "new york"
    ],
    "targetAudience": [
      "young professionals",
      "sports fans"
    ],
    "contractTypes": [
      "ONE_OFF",
      "SHORT_TERM"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "CONTENT_SERIES"
    ],
    "audienceFit": 65,
    "followers": 67000,
    "engagementRate": 6.8,
    "incomeRange": null,
    "budgetMin": 3000,
    "budgetMax": 20000,
    "createdAt": "2026-06-23T22:31:56.128Z",
    "updatedAt": "2026-06-23T22:31:56.128Z"
  },
  {
    "id": "cmqr7yqxv000fr7ibm8zszhuu",
    "name": "Iris Zhang",
    "photoUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "bio": "Badminton champion, international level",
    "school": "International Sports Center",
    "sports": [
      "badminton"
    ],
    "degrees": [
      "Sports Science"
    ],
    "values": [
      "precision",
      "discipline",
      "health"
    ],
    "geographicFocus": [
      "california",
      "national"
    ],
    "targetAudience": [
      "international audience",
      "fitness",
      "athletes"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "AMBASSADOR"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "BRAND_AMBASSADOR"
    ],
    "audienceFit": 70,
    "followers": 56000,
    "engagementRate": 6.1,
    "incomeRange": null,
    "budgetMin": 5000,
    "budgetMax": 40000,
    "createdAt": "2026-06-23T22:31:56.132Z",
    "updatedAt": "2026-06-23T22:31:56.132Z"
  },
  {
    "id": "cmqr7yqxt0008r7ib1dyqd77t",
    "name": "Morgan Lee",
    "photoUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "bio": "Collegiate volleyball, setter position",
    "school": "Pacific University",
    "sports": [
      "volleyball"
    ],
    "degrees": [
      "Communications"
    ],
    "values": [
      "teamwork",
      "empowerment"
    ],
    "geographicFocus": [
      "california",
      "pacific"
    ],
    "targetAudience": [
      "college athletes",
      "young women"
    ],
    "contractTypes": [
      "ONE_OFF",
      "SHORT_TERM"
    ],
    "opportunityTypes": [
      "PRODUCT_SEEDING",
      "CONTENT_SERIES"
    ],
    "audienceFit": 70,
    "followers": 54000,
    "engagementRate": 5.9,
    "incomeRange": null,
    "budgetMin": 2500,
    "budgetMax": 18000,
    "createdAt": "2026-06-23T22:31:56.129Z",
    "updatedAt": "2026-06-23T22:31:56.129Z"
  },
  {
    "id": "cmqr7yqxt0009r7ibi8ra4jei",
    "name": "Derek Jackson",
    "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "bio": "Tennis player, ATP aspirant",
    "school": "Elite Academy",
    "sports": [
      "tennis"
    ],
    "degrees": [
      "Sports Science"
    ],
    "values": [
      "excellence",
      "dedication",
      "innovation"
    ],
    "geographicFocus": [
      "florida",
      "miami"
    ],
    "targetAudience": [
      "luxury brands",
      "affluent audience"
    ],
    "contractTypes": [
      "LONG_TERM",
      "AMBASSADOR"
    ],
    "opportunityTypes": [
      "EVENT_APPEARANCE",
      "BRAND_AMBASSADOR"
    ],
    "audienceFit": 75,
    "followers": 45000,
    "engagementRate": 3.8,
    "incomeRange": null,
    "budgetMin": 10000,
    "budgetMax": 75000,
    "createdAt": "2026-06-23T22:31:56.130Z",
    "updatedAt": "2026-06-23T22:31:56.130Z"
  },
  {
    "id": "cmqr7yqxv000dr7ib2ijlgv0s",
    "name": "Zara Khan",
    "photoUrl": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    "bio": "College lacrosse, attacker",
    "school": "Northeast University",
    "sports": [
      "lacrosse"
    ],
    "degrees": [
      "Marketing"
    ],
    "values": [
      "teamwork",
      "community",
      "empowerment"
    ],
    "geographicFocus": [
      "northeast",
      "new england"
    ],
    "targetAudience": [
      "college athletes",
      "young women",
      "fitness"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "ONE_OFF"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "PRODUCT_SEEDING"
    ],
    "audienceFit": 68,
    "followers": 43000,
    "engagementRate": 5.5,
    "incomeRange": null,
    "budgetMin": 3000,
    "budgetMax": 25000,
    "createdAt": "2026-06-23T22:31:56.131Z",
    "updatedAt": "2026-06-23T22:31:56.131Z"
  },
  {
    "id": "cmqr7yqxu000cr7ibdmtp0ek7",
    "name": "Marcus Thompson",
    "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "bio": "College golf champion, pro aspirant",
    "school": "Elite Golf Academy",
    "sports": [
      "golf"
    ],
    "degrees": [
      "Finance"
    ],
    "values": [
      "excellence",
      "luxury",
      "tradition"
    ],
    "geographicFocus": [
      "georgia",
      "atlanta"
    ],
    "targetAudience": [
      "affluent golfers",
      "professionals"
    ],
    "contractTypes": [
      "LONG_TERM",
      "AMBASSADOR"
    ],
    "opportunityTypes": [
      "EVENT_APPEARANCE",
      "BRAND_AMBASSADOR"
    ],
    "audienceFit": 72,
    "followers": 32000,
    "engagementRate": 4.2,
    "incomeRange": null,
    "budgetMin": 25000,
    "budgetMax": 200000,
    "createdAt": "2026-06-23T22:31:56.131Z",
    "updatedAt": "2026-06-23T22:31:56.131Z"
  },
  {
    "id": "cmqr7yqxv000er7ibktqri50s",
    "name": "Blake Anderson",
    "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "bio": "Rugby player, emerging pro",
    "school": "Rugby Academy",
    "sports": [
      "rugby"
    ],
    "degrees": [
      "Sports Management"
    ],
    "values": [
      "toughness",
      "community",
      "excellence"
    ],
    "geographicFocus": [
      "california"
    ],
    "targetAudience": [
      "sports enthusiasts",
      "young men"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "LONG_TERM"
    ],
    "opportunityTypes": [
      "PRODUCT_SEEDING",
      "CONTENT_SERIES"
    ],
    "audienceFit": 62,
    "followers": 28000,
    "engagementRate": 4.9,
    "incomeRange": null,
    "budgetMin": 4000,
    "budgetMax": 30000,
    "createdAt": "2026-06-23T22:31:56.132Z",
    "updatedAt": "2026-06-23T22:31:56.132Z"
  },
  {
    "id": "cmqr7yqxw000gr7ibw6dg8w66",
    "name": "Dakota Price",
    "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "bio": "Wrestling NCAA champion",
    "school": "Wrestling Institute",
    "sports": [
      "wrestling"
    ],
    "degrees": [
      "Exercise Science"
    ],
    "values": [
      "toughness",
      "dedication",
      "excellence"
    ],
    "geographicFocus": [
      "midwest",
      "iowa"
    ],
    "targetAudience": [
      "athletes",
      "combat sports fans"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "ONE_OFF"
    ],
    "opportunityTypes": [
      "PRODUCT_SEEDING",
      "SOCIAL_POST"
    ],
    "audienceFit": 65,
    "followers": 22000,
    "engagementRate": 4.3,
    "incomeRange": null,
    "budgetMin": 2000,
    "budgetMax": 15000,
    "createdAt": "2026-06-23T22:31:56.132Z",
    "updatedAt": "2026-06-23T22:31:56.132Z"
  }
] as unknown as AthleteProfile[];

export const SEED_BRANDS: BrandProfile[] = [
  {
    "id": "cmqr7yqy1000qr7ibuxyer121",
    "name": "LearnHub EdTech",
    "logoUrl": "https://images.unsplash.com/photo-1516321318423-f06f70991ca0",
    "description": "Educational technology for student-athletes",
    "industry": "Education Technology",
    "campaignGoal": "Student user acquisition",
    "targetAudience": [
      "college athletes",
      "students",
      "young professionals"
    ],
    "geographicFocus": [
      "national",
      "online"
    ],
    "interestAreas": [
      "education",
      "technology",
      "learning"
    ],
    "interestFreeText": null,
    "values": [
      "education",
      "empowerment",
      "innovation"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "AFFILIATE"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "CONTENT_SERIES"
    ],
    "budgetMin": 2500,
    "budgetMax": 45000,
    "createdAt": "2026-06-23T22:31:56.138Z",
    "updatedAt": "2026-06-23T22:31:56.138Z"
  },
  {
    "id": "cmqr7yqy0000or7ib2551r8m4",
    "name": "BeautyBlend Cosmetics",
    "logoUrl": "https://images.unsplash.com/photo-1596462502278-af0a1e43f0e7",
    "description": "Inclusive beauty and cosmetics for athletes",
    "industry": "Beauty & Cosmetics",
    "campaignGoal": "Brand positioning and influencer partnerships",
    "targetAudience": [
      "young women",
      "athletes",
      "gen-z"
    ],
    "geographicFocus": [
      "national",
      "online"
    ],
    "interestAreas": [
      "beauty",
      "cosmetics",
      "wellness"
    ],
    "interestFreeText": null,
    "values": [
      "inclusion",
      "empowerment",
      "health"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "LONG_TERM"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "PRODUCT_SEEDING",
      "CONTENT_SERIES"
    ],
    "budgetMin": 4000,
    "budgetMax": 80000,
    "createdAt": "2026-06-23T22:31:56.137Z",
    "updatedAt": "2026-06-23T22:31:56.137Z"
  },
  {
    "id": "cmqr7yqy1000pr7ib11lpuh6p",
    "name": "PowerDrink Beverages",
    "logoUrl": "https://images.unsplash.com/photo-1608270861620-7291c3c05a60",
    "description": "Sports drink brand for athlete endorsements",
    "industry": "Beverage",
    "campaignGoal": "College athlete market penetration",
    "targetAudience": [
      "athletes",
      "fitness enthusiasts",
      "college students"
    ],
    "geographicFocus": [
      "national"
    ],
    "interestAreas": [
      "beverages",
      "sports",
      "fitness"
    ],
    "interestFreeText": null,
    "values": [
      "performance",
      "health",
      "excellence"
    ],
    "contractTypes": [
      "ONE_OFF",
      "SHORT_TERM",
      "AMBASSADOR"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "BRAND_AMBASSADOR",
      "PRODUCT_SEEDING"
    ],
    "budgetMin": 3000,
    "budgetMax": 100000,
    "createdAt": "2026-06-23T22:31:56.137Z",
    "updatedAt": "2026-06-23T22:31:56.137Z"
  },
  {
    "id": "cmqr7yqxz000mr7ib3mvhiewe",
    "name": "EcoGear Athletics",
    "logoUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "description": "Eco-friendly sports equipment and apparel",
    "industry": "Sports Equipment",
    "campaignGoal": "Environmental advocacy and sales",
    "targetAudience": [
      "environmentally conscious athletes",
      "youth"
    ],
    "geographicFocus": [
      "california",
      "pacific"
    ],
    "interestAreas": [
      "sustainability",
      "sports",
      "outdoor"
    ],
    "interestFreeText": null,
    "values": [
      "sustainability",
      "health",
      "community"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "LONG_TERM"
    ],
    "opportunityTypes": [
      "BRAND_AMBASSADOR",
      "CONTENT_SERIES"
    ],
    "budgetMin": 5000,
    "budgetMax": 60000,
    "createdAt": "2026-06-23T22:31:56.136Z",
    "updatedAt": "2026-06-23T22:31:56.136Z"
  },
  {
    "id": "cmqr7yqy0000nr7ibyvomq5wk",
    "name": "PlayZone Gaming",
    "logoUrl": "https://images.unsplash.com/photo-1538481143081-267382cc4a5f",
    "description": "Gaming and esports brand sponsorships",
    "industry": "Entertainment & Gaming",
    "campaignGoal": "Esports audience engagement",
    "targetAudience": [
      "gamers",
      "gen-z",
      "esports fans"
    ],
    "geographicFocus": [
      "national",
      "online"
    ],
    "interestAreas": [
      "gaming",
      "esports",
      "technology"
    ],
    "interestFreeText": null,
    "values": [
      "innovation",
      "community",
      "fun"
    ],
    "contractTypes": [
      "AFFILIATE",
      "SHORT_TERM"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "CONTENT_SERIES"
    ],
    "budgetMin": 2000,
    "budgetMax": 35000,
    "createdAt": "2026-06-23T22:31:56.136Z",
    "updatedAt": "2026-06-23T22:31:56.136Z"
  },
  {
    "id": "cmqr7yqxz000lr7ibc34tm6s6",
    "name": "The Grind Cafe",
    "logoUrl": "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
    "description": "Regional coffee chain focused on student athletes",
    "industry": "Food & Beverage",
    "campaignGoal": "Local brand awareness",
    "targetAudience": [
      "college students",
      "athletes",
      "young adults"
    ],
    "geographicFocus": [
      "chicago",
      "midwest"
    ],
    "interestAreas": [
      "food",
      "coffee",
      "community"
    ],
    "interestFreeText": null,
    "values": [
      "community",
      "quality",
      "local"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "LONG_TERM"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "EVENT_APPEARANCE",
      "PRODUCT_SEEDING"
    ],
    "budgetMin": 1000,
    "budgetMax": 15000,
    "createdAt": "2026-06-23T22:31:56.135Z",
    "updatedAt": "2026-06-23T22:31:56.135Z"
  },
  {
    "id": "cmqr7yqxy000kr7ibimeprr74",
    "name": "FinFlow App",
    "logoUrl": "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    "description": "Fintech app for college budgeting and investing",
    "industry": "Financial Services",
    "campaignGoal": "User acquisition",
    "targetAudience": [
      "college athletes",
      "gen-z",
      "young professionals"
    ],
    "geographicFocus": [
      "national",
      "online"
    ],
    "interestAreas": [
      "finance",
      "technology",
      "fintech"
    ],
    "interestFreeText": null,
    "values": [
      "innovation",
      "empowerment",
      "education"
    ],
    "contractTypes": [
      "ONE_OFF",
      "AFFILIATE"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "PRODUCT_SEEDING"
    ],
    "budgetMin": 3000,
    "budgetMax": 40000,
    "createdAt": "2026-06-23T22:31:56.135Z",
    "updatedAt": "2026-06-23T22:31:56.135Z"
  },
  {
    "id": "cmqr7yqxy000jr7ib206qr06b",
    "name": "ThreadWear Co",
    "logoUrl": "https://images.unsplash.com/photo-1591047990852-26d08d5c5b41",
    "description": "Sustainable athletic apparel for college athletes",
    "industry": "Apparel & Fashion",
    "campaignGoal": "Student brand loyalty",
    "targetAudience": [
      "college athletes",
      "young adults",
      "athletes"
    ],
    "geographicFocus": [
      "midwest",
      "northeast"
    ],
    "interestAreas": [
      "apparel",
      "sports",
      "sustainability"
    ],
    "interestFreeText": null,
    "values": [
      "sustainability",
      "quality",
      "community"
    ],
    "contractTypes": [
      "SHORT_TERM",
      "LONG_TERM"
    ],
    "opportunityTypes": [
      "PRODUCT_SEEDING",
      "SOCIAL_POST"
    ],
    "budgetMin": 1500,
    "budgetMax": 25000,
    "createdAt": "2026-06-23T22:31:56.134Z",
    "updatedAt": "2026-06-23T22:31:56.134Z"
  },
  {
    "id": "cmqr7yqxw000ir7ibw1nckznl",
    "name": "FitPulse Nutrition",
    "logoUrl": "https://images.unsplash.com/photo-1552820728-8ac41f1ce891",
    "description": "Premium DTC nutrition and supplements for athletes",
    "industry": "Health & Wellness",
    "campaignGoal": "Brand awareness and conversion",
    "targetAudience": [
      "gen-z fitness fans",
      "athletes",
      "health enthusiasts"
    ],
    "geographicFocus": [
      "national",
      "online"
    ],
    "interestAreas": [
      "fitness",
      "nutrition",
      "health",
      "athletics"
    ],
    "interestFreeText": null,
    "values": [
      "health",
      "performance",
      "excellence"
    ],
    "contractTypes": [
      "ONE_OFF",
      "SHORT_TERM",
      "AFFILIATE"
    ],
    "opportunityTypes": [
      "SOCIAL_POST",
      "PRODUCT_SEEDING",
      "CONTENT_SERIES"
    ],
    "budgetMin": 2000,
    "budgetMax": 50000,
    "createdAt": "2026-06-23T22:31:56.133Z",
    "updatedAt": "2026-06-23T22:31:56.133Z"
  }
] as unknown as BrandProfile[];

export const SEED_CAMPAIGNS: Campaign[] = [
  {
    "id": "camp_offline_0",
    "brandId": "cmqr7yqy1000qr7ibuxyer121",
    "athleteId": "cmqr7yqxu000br7ibhtb2f0p9",
    "name": "Spring Performance Push",
    "status": "ACTIVE",
    "budget": 18000,
    "startDate": "1970-01-01T00:00:00.000Z",
    "endDate": "1970-01-01T00:00:00.000Z",
    "notes": "Multi-post performance content series.",
    "createdAt": "1970-01-01T00:00:00.000Z",
    "updatedAt": "1970-01-01T00:00:00.000Z"
  },
  {
    "id": "camp_offline_1",
    "brandId": "cmqr7yqy1000qr7ibuxyer121",
    "athleteId": null,
    "name": "Campus Ambassador Wave",
    "status": "DRAFT",
    "budget": 9000,
    "startDate": "1970-01-01T00:00:00.000Z",
    "endDate": "1970-01-01T00:00:00.000Z",
    "notes": "Recruiting student-athlete ambassadors.",
    "createdAt": "1970-01-01T00:00:00.000Z",
    "updatedAt": "1970-01-01T00:00:00.000Z"
  },
  {
    "id": "camp_offline_2",
    "brandId": "cmqr7yqy1000pr7ib11lpuh6p",
    "athleteId": "cmqr7yqxu000ar7ibti9gpgja",
    "name": "App Launch Activation",
    "status": "ACTIVE",
    "budget": 25000,
    "startDate": "1970-01-01T00:00:00.000Z",
    "endDate": "1970-01-01T00:00:00.000Z",
    "notes": "Launch-week social activation.",
    "createdAt": "1970-01-01T00:00:00.000Z",
    "updatedAt": "1970-01-01T00:00:00.000Z"
  },
  {
    "id": "camp_offline_3",
    "brandId": "cmqr7yqy0000nr7ibyvomq5wk",
    "athleteId": "cmqr7yqxp0004r7ib0f1evh07",
    "name": "Sustainability Story",
    "status": "PAUSED",
    "budget": 12000,
    "startDate": "1970-01-01T00:00:00.000Z",
    "endDate": "1970-01-01T00:00:00.000Z",
    "notes": "On hold pending creative review.",
    "createdAt": "1970-01-01T00:00:00.000Z",
    "updatedAt": "1970-01-01T00:00:00.000Z"
  },
  {
    "id": "camp_offline_4",
    "brandId": "cmqr7yqy0000or7ib2551r8m4",
    "athleteId": "cmqr7yqxs0007r7ibn62yfuns",
    "name": "Holiday Apparel Drop",
    "status": "COMPLETED",
    "budget": 15000,
    "startDate": "1970-01-01T00:00:00.000Z",
    "endDate": "1970-01-01T00:00:00.000Z",
    "notes": "Wrapped Q4 — strong ROI.",
    "createdAt": "1970-01-01T00:00:00.000Z",
    "updatedAt": "1970-01-01T00:00:00.000Z"
  }
] as unknown as Campaign[];
