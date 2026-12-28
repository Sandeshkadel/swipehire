import type { AppState, Application, Candidate, Job, Message, User } from "./types";
import { hoursAgo } from "@/lib/utils";

export const DEMO_SEEKER_EMAIL = "seeker@swipehire.app";
export const DEMO_COMPANY_EMAIL = "hiring@swipehire.app";
export const DEMO_PASSWORD = "Password123!";

const companies: Record<string, { name: string; verified: boolean }> = {
  "c-brew": { name: "Brew & Bloom Coffee Co", verified: true },
  "c-grind": { name: "Urban Grind Coffee", verified: false },
  "c-drive": { name: "DriveTime Logistics", verified: true },
  "c-nord": { name: "Nordica Retail", verified: true },
  "c-clean": { name: "CityClean Services", verified: false },
  "c-tech": { name: "TechNest Labs", verified: true },
  "c-build": { name: "Kite Build Co", verified: false },
  "c-kids": { name: "Little Steps Nursery", verified: true },
  "c-pets": { name: "Paw Patrols", verified: false },
  "c-demo": { name: "Harbor & Vine Hospitality", verified: false },
};

const jobs: Job[] = [
  {
    id: "j1",
    companyId: "c-brew",
    title: "Barista — Soho",
    category: "Barista",
    description:
      "Brew & Bloom is looking for a skilled barista to craft specialty drinks, pour beautiful latte art, and keep our counter humming during the morning rush. We're a small, warm team that takes coffee seriously.",
    skills: ["Espresso", "Latte Art", "Customer Service"],
    salaryMin: 26000,
    salaryMax: 31000,
    salaryUnit: "yr",
    location: "Manchester, City Centre",
    distanceKm: 1.2,
    jobType: "full-time",
    postedAt: hoursAgo(2),
    immediateStart: false,
    benefits: ["Free coffee & pastries", "Staff discount", "20 days holiday"],
    requirements: ["1+ years barista experience", "Passion for specialty coffee", "Weekend availability"],
  },
  {
    id: "j2",
    companyId: "c-grind",
    title: "Bar Staff — Evenings",
    category: "Bar Staff",
    description:
      "Join Urban Grind's evening team. Serving cocktails, pouring pints and keeping the vibe alive. Ideal for students and evening-only availability.",
    skills: ["Mixology", "Till Operation", "Teamwork"],
    salaryMin: 12,
    salaryMax: 14,
    salaryUnit: "hr",
    location: "Manchester, Northern Quarter",
    distanceKm: 0.8,
    jobType: "gig",
    postedAt: hoursAgo(0.75),
    immediateStart: true,
    benefits: ["Flexible shifts", "Tips shared nightly", "Staff nights out"],
    requirements: ["18+", "No experience required — training given"],
  },
  {
    id: "j3",
    companyId: "c-drive",
    title: "Delivery Driver",
    category: "Driver & Delivery",
    description:
      "Flexible courier runs across the city with a provided vehicle. Peak-hour bonuses and same-day pay available for reliable drivers.",
    skills: ["Clean Licence", "GPS Navigation", "Time Management"],
    salaryMin: 14,
    salaryMax: 17,
    salaryUnit: "hr",
    location: "Manchester, Ancoats",
    distanceKm: 4.5,
    jobType: "gig",
    postedAt: hoursAgo(3),
    immediateStart: true,
    benefits: ["Same-day pay", "Fuel covered", "Choose your hours"],
    requirements: ["Valid driving licence", "Own smartphone"],
  },
  {
    id: "j4",
    companyId: "c-nord",
    title: "Retail Associate",
    category: "Retail",
    description:
      "Help customers find their style at Nordica. Part-time weekend shifts on the shop floor with real progression into supervisor roles.",
    skills: ["Customer Service", "POS", "Merchandising"],
    salaryMin: 11.5,
    salaryMax: 12.5,
    salaryUnit: "hr",
    location: "Manchester, Arndale",
    distanceKm: 2.1,
    jobType: "part-time",
    postedAt: hoursAgo(5),
    immediateStart: false,
    benefits: ["Staff discount 30%", "Pension", "Sales bonus"],
    requirements: ["Retail experience preferred", "Weekend availability"],
  },
  {
    id: "j5",
    companyId: "c-drive",
    title: "Warehouse Operative",
    category: "Warehouse",
    description:
      "Pick, pack and ship with a friendly logistics team. Fast-paced but supportive, with a clear path to team-lead for the right person.",
    skills: ["Forklift", "Inventory", "Safety"],
    salaryMin: 24500,
    salaryMax: 27000,
    salaryUnit: "yr",
    location: "Manchester, Salford Quays",
    distanceKm: 6,
    jobType: "full-time",
    postedAt: hoursAgo(26),
    immediateStart: false,
    benefits: ["Overtime 1.5x", "Free parking", "Career progression"],
    requirements: ["Ability to lift 20kg", "Shift rotation"],
  },
  {
    id: "j6",
    companyId: "c-demo",
    title: "Chef & Cook",
    category: "Chef & Cook",
    description:
      "Harbor & Vine is hiring a reliable chef for our seasonal menu. Prep, cook and plate with a passionate kitchen crew in a beautiful riverside venue.",
    skills: ["Food Safety", "Menu Prep", "Teamwork"],
    salaryMin: 28000,
    salaryMax: 34000,
    salaryUnit: "yr",
    location: "Manchester, Castlefield",
    distanceKm: 3.4,
    jobType: "full-time",
    postedAt: hoursAgo(8),
    immediateStart: false,
    benefits: ["Meals on shift", "28 days holiday", "Staff parties"],
    requirements: ["2+ years kitchen experience", "HACCP knowledge"],
  },
  {
    id: "j7",
    companyId: "c-tech",
    title: "Customer Support Specialist",
    category: "Remote/Office",
    description:
      "Help TechNest customers across chat and email. Fully remote, structured shifts, and a genuinely kind team. Training included.",
    skills: ["Written Communication", "Problem Solving", "CRM"],
    salaryMin: 24000,
    salaryMax: 27000,
    salaryUnit: "yr",
    location: "Remote (UK)",
    distanceKm: 0,
    jobType: "part-time",
    postedAt: hoursAgo(12),
    immediateStart: false,
    benefits: ["Work from home", "Laptop provided", "Wellness budget"],
    requirements: ["Reliable internet", "Typing 40wpm"],
  },
  {
    id: "j8",
    companyId: "c-clean",
    title: "Commercial Cleaner",
    category: "Cleaning",
    description:
      "Morning and evening cleans across city-centre offices. Reliable, friendly team with consistent routes — no agency juggling.",
    skills: ["Deep Cleaning", "Eco Products", "Reliability"],
    salaryMin: 11.8,
    salaryMax: 13,
    salaryUnit: "hr",
    location: "Manchester, City Centre",
    distanceKm: 1.8,
    jobType: "part-time",
    postedAt: hoursAgo(20),
    immediateStart: true,
    benefits: ["Uniform provided", "Paid travel", "Consistent hours"],
    requirements: ["Right to work", "Early start availability"],
  },
  {
    id: "j9",
    companyId: "c-build",
    title: "Construction Labourer",
    category: "Construction & Trades",
    description:
      "Site labouring for a busy residential build. Full PPE, competitive day rates and the chance to learn trade skills on the job.",
    skills: ["Site Safety", "Manual Handling", "Trade Tools"],
    salaryMin: 15,
    salaryMax: 17,
    salaryUnit: "hr",
    location: "Manchester, Media City",
    distanceKm: 7.2,
    jobType: "full-time",
    postedAt: hoursAgo(30),
    immediateStart: false,
    benefits: ["CSCS card funded", "Overtime available", "Weekly pay"],
    requirements: ["CSCS card or willingness to gain", "6am starts"],
  },
  {
    id: "j10",
    companyId: "c-kids",
    title: "Childcare Assistant",
    category: "Child Care",
    description:
      "Support our nursery team with daily routines, play and learning. Warm, well-resourced setting with strong training culture.",
    skills: ["Childcare", "Safeguarding", "Creativity"],
    salaryMin: 23000,
    salaryMax: 26000,
    salaryUnit: "yr",
    location: "Manchester, Didsbury",
    distanceKm: 5.6,
    jobType: "part-time",
    postedAt: hoursAgo(48),
    immediateStart: false,
    benefits: ["Funded qualifications", "Free meals", "Childcare discount"],
    requirements: ["DBS check", "Genuine love of working with children"],
  },
  {
    id: "j11",
    companyId: "c-tech",
    title: "Social Media Assistant",
    category: "Remote/Office",
    description:
      "Create short-form content for TechNest's social channels. Portfolio-friendly role with flexible hours and real creative freedom.",
    skills: ["Content Creation", "Reels", "Copywriting"],
    salaryMin: 13,
    salaryMax: 15,
    salaryUnit: "hr",
    location: "Remote (UK)",
    distanceKm: 0,
    jobType: "gig",
    postedAt: hoursAgo(6),
    immediateStart: true,
    benefits: ["Portfolio credits", "Flexible hours", "Kit discounts"],
    requirements: ["Portfolio of short-form content"],
  },
  {
    id: "j12",
    companyId: "c-pets",
    title: "Dog Walker & Sitter",
    category: "Animal Care",
    description:
      "Walk and care for an adorable roster of local dogs. Build your own route, set your own hours, and get paid per walk.",
    skills: ["Dog Handling", "Reliability", "First Aid"],
    salaryMin: 12,
    salaryMax: 15,
    salaryUnit: "hr",
    location: "Manchester, Chorlton",
    distanceKm: 4.9,
    jobType: "gig",
    postedAt: hoursAgo(15),
    immediateStart: true,
    benefits: ["Set your own hours", "Per-walk pay", "Pet first aid funded"],
    requirements: ["Comfortable with all breeds", "Own transport a plus"],
  },
  {
    id: "j13",
    companyId: "c-demo",
    title: "Senior Barista",
    category: "Barista",
    description:
      "Lead our bar team at Harbor & Vine's flagship café. Dial in espresso, train juniors and own the customer experience during peak service.",
    skills: ["Espresso", "Latte Art", "Team Leadership"],
    salaryMin: 27000,
    salaryMax: 30000,
    salaryUnit: "yr",
    location: "Manchester, Castlefield",
    distanceKm: 3.4,
    jobType: "full-time",
    postedAt: hoursAgo(10),
    immediateStart: false,
    benefits: ["Leadership training", "Profit share", "Free meals"],
    requirements: ["2+ years specialty coffee", "Barista training experience"],
  },
  {
    id: "j14",
    companyId: "c-demo",
    title: "Shift Lead — Café",
    category: "Hospitality",
    description:
      "Run smooth shifts at our riverside café — open, close, manage the floor and keep service warm even when it's busy.",
    skills: ["Hospitality", "Scheduling", "Upselling"],
    salaryMin: 24000,
    salaryMax: 27000,
    salaryUnit: "yr",
    location: "Manchester, Castlefield",
    distanceKm: 3.4,
    jobType: "full-time",
    postedAt: hoursAgo(14),
    immediateStart: false,
    benefits: ["Tips shared", "Development plan", "28 days holiday"],
    requirements: ["1+ years shift management", "Food hygiene level 2"],
  },
  {
    id: "j15",
    companyId: "c-demo",
    title: "Kitchen Porter",
    category: "Chef & Cook",
    description:
      "Keep our kitchen spotless and prepped. A great first step into hospitality with a supportive team and free meals on shift.",
    skills: ["Cleaning", "Food Safety", "Teamwork"],
    salaryMin: 11.9,
    salaryMax: 13,
    salaryUnit: "hr",
    location: "Manchester, Castlefield",
    distanceKm: 3.4,
    jobType: "part-time",
    postedAt: hoursAgo(18),
    immediateStart: true,
    benefits: ["Free meals", "Flexible shifts", "Kitchen training"],
    requirements: ["Willingness to learn", "Evening shifts"],
  },
];

const candidates: Candidate[] = [
  {
    id: "c1",
    name: "Maya Chen",
    headline: "Barista · 3 yrs exp",
    skills: ["Espresso", "Latte Art", "POS", "Customer Service"],
    bio: "Specialty coffee nerd who loves the morning rush. Known for a fast hand, a friendly manner and latte art worth photographing.",
    yearsExp: 3,
    resumeScore: 92,
    experience: [
      { id: "x1", role: "Barista", company: "Bluebird Café", duration: "2022–Now" },
      { id: "x2", role: "Barista", company: "Costa", duration: "2020–2022" },
    ],
    education: [{ id: "e1", institution: "Manchester College", qualification: "NVQ in Hospitality", year: "2020" }],
  },
  {
    id: "c2",
    name: "Liam O'Connor",
    headline: "Café Supervisor · 5 yrs exp",
    skills: ["Team Leadership", "Barista", "Scheduling"],
    bio: "Five years running café floors. I keep shifts calm, tills balanced and regulars greeted by name.",
    yearsExp: 5,
    resumeScore: 88,
    experience: [
      { id: "x1", role: "Café Supervisor", company: "Grounded", duration: "2021–Now" },
      { id: "x2", role: "Barista", company: "Pret A Manger", duration: "2019–2021" },
    ],
    education: [{ id: "e1", institution: "Liverpool John Moores", qualification: "BA Hospitality", year: "2019" }],
  },
  {
    id: "c3",
    name: "Sofia Rossi",
    headline: "Line Cook · 4 yrs exp",
    skills: ["Food Safety", "Menu Prep", "Italian Cuisine"],
    bio: "Fast, clean and calm under pressure. I've run pasta stations for busy Friday services and never dropped a pass.",
    yearsExp: 4,
    resumeScore: 85,
    experience: [
      { id: "x1", role: "Line Cook", company: "Trattoria Mamma", duration: "2022–Now" },
      { id: "x2", role: "Prep Cook", company: "Bella Vista", duration: "2021–2022" },
    ],
    education: [{ id: "e1", institution: "Le Cordon Bleu", qualification: "Culinary Diploma", year: "2021" }],
  },
  {
    id: "c4",
    name: "Noah Williams",
    headline: "Kitchen Porter · 2 yrs exp",
    skills: ["Cleaning", "Food Safety", "Teamwork"],
    bio: "Reliable, hard-working porter. I treat every kitchen like my own — spotless, stocked and ready for service.",
    yearsExp: 2,
    resumeScore: 74,
    experience: [{ id: "x1", role: "Kitchen Porter", company: "The Grey Hare", duration: "2023–Now" }],
    education: [{ id: "e1", institution: "Local Sixth Form", qualification: "A-Levels", year: "2023" }],
  },
  {
    id: "c5",
    name: "Emma Novak",
    headline: "Bar Manager · 6 yrs exp",
    skills: ["Mixology", "Inventory", "Staff Training"],
    bio: "Built a bar team from scratch and grew beverage sales 30% year on year. Passionate about training and standards.",
    yearsExp: 6,
    resumeScore: 90,
    experience: [
      { id: "x1", role: "Bar Manager", company: "The Copper Kettle", duration: "2021–Now" },
      { id: "x2", role: "Assistant Manager", company: "The Foundry", duration: "2019–2021" },
    ],
    education: [{ id: "e1", institution: "Sheffield Hallam", qualification: "BSc Hospitality Management", year: "2019" }],
  },
  {
    id: "c6",
    name: "Omar Haddad",
    headline: "Delivery Driver · 3 yrs exp",
    skills: ["Clean Licence", "GPS", "Time Management"],
    bio: "Three years of city courier work. Know every shortcut in Manchester and I've never missed a drop window.",
    yearsExp: 3,
    resumeScore: 78,
    experience: [
      { id: "x1", role: "Courier", company: "Swift Rides", duration: "2022–Now" },
      { id: "x2", role: "Delivery Driver", company: "Just Eat", duration: "2021–2022" },
    ],
    education: [],
  },
  {
    id: "c7",
    name: "Priya Sharma",
    headline: "Retail Associate · 2 yrs exp",
    skills: ["POS", "Merchandising", "Sales"],
    bio: "Friendly, fashion-literate associate who loves styling customers and hitting targets through great service.",
    yearsExp: 2,
    resumeScore: 76,
    experience: [{ id: "x1", role: "Sales Associate", company: "Zara", duration: "2023–Now" }],
    education: [{ id: "e1", institution: "University of Manchester", qualification: "BA Fashion Marketing", year: "2023" }],
  },
  {
    id: "c8",
    name: "Jake Turner",
    headline: "Warehouse Operative · 4 yrs exp",
    skills: ["Forklift", "Inventory", "Safety"],
    bio: "Counterbalance licence, reliable record and a strong back. I hit 99.8% pick accuracy at my last warehouse.",
    yearsExp: 4,
    resumeScore: 81,
    experience: [
      { id: "x1", role: "Warehouse Operative", company: "Nexa Distribution", duration: "2022–Now" },
      { id: "x2", role: "Picker Packer", company: "ParcelHub", duration: "2021–2022" },
    ],
    education: [],
  },
  {
    id: "c9",
    name: "Nina Kim",
    headline: "Host / Front of House · 3 yrs exp",
    skills: ["Hospitality", "Reservations", "Upselling"],
    bio: "The welcome is everything. I've hosted 400-cover venues, managed reservations and turned first-timers into regulars.",
    yearsExp: 3,
    resumeScore: 83,
    experience: [{ id: "x1", role: "Head Host", company: "Vantage Rooftop", duration: "2022–Now" }],
    education: [{ id: "e1", institution: "City College", qualification: "NVQ Hospitality", year: "2022" }],
  },
  {
    id: "c10",
    name: "Felix Braun",
    headline: "Chef de Partie · 5 yrs exp",
    skills: ["Garde Manger", "HACCP", "Plating"],
    bio: "Detail-obsessed chef de partie. Consistent plates, clean pass and a calm demeanour through the busiest services.",
    yearsExp: 5,
    resumeScore: 89,
    experience: [
      { id: "x1", role: "Chef de Partie", company: "The Orchard Room", duration: "2021–Now" },
      { id: "x2", role: "Commis Chef", company: "Silo", duration: "2019–2021" },
    ],
    education: [{ id: "e1", institution: "Westminster Kingsway", qualification: "Professional Chef Diploma", year: "2019" }],
  },
  {
    id: "c11",
    name: "Ava Lindqvist",
    headline: "Commercial Cleaner · 2 yrs exp",
    skills: ["Deep Cleaning", "Eco Products", "Time Management"],
    bio: "Detailed, trusted and always on time. Experienced with office blocks and premium fit-outs.",
    yearsExp: 2,
    resumeScore: 72,
    experience: [{ id: "x1", role: "Cleaner", company: "Sparkle & Co", duration: "2023–Now" }],
    education: [],
  },
  {
    id: "c12",
    name: "Tom Brooks",
    headline: "Junior Chef · 1 yr exp",
    skills: ["Prep", "Knife Skills", "Teamwork"],
    bio: "Hugely keen junior cook. I learn fast, ask the right questions and bring energy every single shift.",
    yearsExp: 1,
    resumeScore: 68,
    experience: [{ id: "x1", role: "Junior Chef", company: "Burger Barn", duration: "2024–Now" }],
    education: [{ id: "e1", institution: "Tech College", qualification: "Catering Level 2", year: "2024" }],
  },
];

const seekerDemo: User = {
  id: "u-seeker",
  role: "seeker",
  identity: { kind: "email", value: DEMO_SEEKER_EMAIL },
  password: DEMO_PASSWORD,
  createdAt: hoursAgo(30 * 24),
  onboardingStep: 4,
  profileComplete: true,
  verification: "unverified",
  location: "Manchester",
  isDemo: true,
  seeker: {
    name: "Alex Rivera",
    dob: "1996-04-12",
    headline: "Hospitality & customer service",
    bio: "Energetic and reliable — I love fast-paced work where great service makes people's day.",
    skills: ["Digital Marketing", "Sales", "Customer Service"],
    experience: [
      { id: "exp1", role: "Shift Supervisor", company: "The Foundry", duration: "2022–Now" },
      { id: "exp2", role: "Barista", company: "Costa Coffee", duration: "2020–2022" },
    ],
    projects: [
      { id: "p1", title: "Till training refresh", description: "Wrote a 20-minute onboarding guide for new bar staff." },
    ],
    education: [{ id: "ed1", institution: "Manchester College", qualification: "NVQ Hospitality", year: "2020" }],
  },
};

const companyDemo: User = {
  id: "u-company",
  role: "company",
  identity: { kind: "email", value: DEMO_COMPANY_EMAIL },
  password: DEMO_PASSWORD,
  createdAt: hoursAgo(60 * 24),
  onboardingStep: 3,
  profileComplete: true,
  verification: "unverified",
  location: "Manchester",
  isDemo: true,
  company: {
    name: "Harbor & Vine Hospitality",
    incorporationDate: "2018-06-01",
    phone: "+44 161 555 0134",
    email: "hello@harborandvine.co.uk",
    location: "Manchester, Castlefield",
    ownerName: "Jordan Whitmore",
    ownerTitle: "Founder & Director",
    website: "harborandvine.co.uk",
  },
};

function seedApplications(): Application[] {
  const apps: Application[] = [];
  const push = (
    id: string,
    jobId: string,
    seekerId: string,
    status: Application["status"],
    hours: number,
    shortlistDraft = false,
  ) => {
    apps.push({
      id,
      jobId,
      companyId: jobs.find((j) => j.id === jobId)!.companyId,
      seekerId,
      status,
      shortlistDraft,
      createdAt: hoursAgo(hours),
      updatedAt: hoursAgo(Math.max(0.5, hours - 2)),
    });
  };

  // Demo company vacancies ← mock candidates
  push("a-j13-c1", "j13", "c1", "sent", 9);
  push("a-j13-c2", "j13", "c2", "sent", 8);
  push("a-j13-c5", "j13", "c5", "shortlisted", 30, false);
  push("a-j13-c11", "j13", "c11", "notSelected", 20);
  push("a-j14-c9", "j14", "c9", "sent", 12);
  push("a-j14-c2", "j14", "c2", "shortlisted", 26, false);
  push("a-j14-c4", "j14", "c4", "notSelected", 15);
  push("a-j14-c12", "j14", "c12", "sent", 10);
  push("a-j15-c12", "j15", "c12", "sent", 16);
  push("a-j15-c3", "j15", "c3", "sent", 14);
  push("a-j15-c11", "j15", "c11", "notSelected", 12);
  push("a-j6-c3", "j6", "c3", "sent", 6);
  push("a-j6-c10", "j6", "c10", "sent", 5);
  push("a-j6-c4", "j6", "c4", "sent", 4);

  // Demo seeker's applications
  push("a-s-j1", "j1", "u-seeker", "shortlisted", 48, false);
  push("a-s-j7", "j7", "u-seeker", "shortlisted", 24, false);
  push("a-s-j3", "j3", "u-seeker", "sent", 6);
  push("a-s-j4", "j4", "u-seeker", "sent", 3);
  push("a-s-j2", "j2", "u-seeker", "draft", 1, false);
  push("a-s-j5", "j5", "u-seeker", "notSelected", 50);
  return apps;
}

function seedThreads(): Record<string, Message[]> {
  return {
    "a-s-j1": [
      { id: "m1", fromId: "system", text: "You applied · Barista — Soho", at: hoursAgo(48), system: true },
      { id: "m2", fromId: "c-brew", text: "Hi Alex — thanks for applying to Brew & Bloom! We were really taken with your profile.", at: hoursAgo(46) },
      { id: "m3", fromId: "u-seeker", text: "Thanks so much! I've heard great things about your team and the Soho counter.", at: hoursAgo(45) },
      { id: "m4", fromId: "c-brew", text: "Would you be free for a quick chat this Thursday around 11am? Nothing formal.", at: hoursAgo(3) },
      { id: "m5", fromId: "u-seeker", text: "Yes, I'm available. Thursday 11 works perfectly.", at: hoursAgo(2) },
    ],
    "a-s-j7": [
      { id: "m1", fromId: "system", text: "You applied · Customer Support Specialist", at: hoursAgo(24), system: true },
      { id: "m2", fromId: "c-tech", text: "Hi Alex! You're shortlisted for the support role. We'll send the skills test shortly.", at: hoursAgo(22) },
      { id: "m3", fromId: "u-seeker", text: "Great news — looking forward to it!", at: hoursAgo(21) },
    ],
    "a-j13-c5": [
      { id: "m1", fromId: "system", text: "You applied · Senior Barista", at: hoursAgo(30), system: true },
      { id: "m2", fromId: "u-company", text: "Emma — great to match with you. When are you free for an interview this week?", at: hoursAgo(20) },
      { id: "m3", fromId: "c5", text: "Any afternoon works for me, ideally after 2pm.", at: hoursAgo(19) },
    ],
    "a-j14-c2": [
      { id: "m1", fromId: "system", text: "You applied · Shift Lead — Café", at: hoursAgo(26), system: true },
      { id: "m2", fromId: "u-company", text: "Liam, your supervisory experience is exactly what we need. Shall we arrange a site visit?", at: hoursAgo(16) },
      { id: "m3", fromId: "c2", text: "Sounds great — can we reschedule to Friday morning?", at: hoursAgo(15) },
    ],
  };
}

export function createSeedState(): AppState {
  const candidatesMap: Record<string, Candidate> = {};
  candidates.forEach((c) => (candidatesMap[c.id] = c));

  const users: Record<string, User> = {};
  for (const [id, meta] of Object.entries(companies)) {
    users[id] = {
      id,
      role: "company",
      identity: { kind: "email", value: `${id}@company.swipehire` },
      password: "n/a",
      createdAt: hoursAgo(400 * 24),
      onboardingStep: 3,
      profileComplete: true,
      verification: meta.verified ? "verified" : "unverified",
      location: "Manchester",
      company: {
        name: meta.name,
        incorporationDate: "2015-01-01",
        phone: "+44 161 000 0000",
        email: `hello@${id}.co`,
        location: "Manchester",
        ownerName: meta.name,
        ownerTitle: "Owner",
        website: `${id}.example.com`,
      },
    };
  }
  users["u-seeker"] = seekerDemo;
  users["u-company"] = companyDemo;

  const jobMap = new Map(jobs.map((j) => [j.id, j]));
  void jobMap;

  return {
    hydrated: false,
    session: null,
    users,
    jobs,
    candidates: candidatesMap,
    applications: seedApplications(),
    threads: seedThreads(),
    filters: {
      category: null,
      jobType: "all",
      radiusKm: 25,
      immediateStart: false,
      location: "Manchester",
    },
    pendingMatch: null,
    toast: null,
  };
}
