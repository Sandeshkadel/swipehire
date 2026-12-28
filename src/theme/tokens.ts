export const COLORS = {
  coral: "#FF4D5B",
  coralDeep: "#E63B49",
  indigo: "#5B5FEF",
  indigoDeep: "#4246E0",
  mint: "#0FBF82",
  amber: "#E78A00",
  rose: "#E5484D",
  ink: "#16161E",
  ink2: "#5D5D70",
  ink3: "#9A9AAC",
  bg: "#F7F7FA",
  darkBg: "#0F0F14",
};

export const AVATAR_GRADIENTS: [string, string][] = [
  ["#FF9A8B", "#FF6A88"],
  ["#7F7FD5", "#86A8E7"],
  ["#F6D365", "#FDA085"],
  ["#5EE7DF", "#B490CA"],
  ["#F857A6", "#FF5858"],
  ["#30CFD0", "#330867"],
  ["#A18CD1", "#FBC2EB"],
  ["#FCCF31", "#F55555"],
  ["#43E97B", "#38F9D7"],
  ["#FA709A", "#FEE140"],
];

export const SPRING = {
  step: { damping: 20, stiffness: 250, mass: 0.9 },
  snap: { damping: 18, stiffness: 230 },
  card: { damping: 16, stiffness: 150, mass: 0.8 },
  fly: { damping: 24, stiffness: 260, mass: 0.7 },
  sheet: { damping: 26, stiffness: 320, mass: 0.9 },
  toast: { damping: 20, stiffness: 340, mass: 0.8 },
};

export const RADIUS = { card: 20, sheet: 28, pill: 999, input: 14 };

export const CATEGORIES = [
  "Animal Care",
  "Art/Media/Design",
  "Bar Staff",
  "Barista",
  "Chef & Cook",
  "Child Care",
  "Cleaning",
  "Construction & Trades",
  "Customer Service",
  "Driver & Delivery",
  "Hospitality",
  "Retail",
  "Warehouse",
  "Remote/Office",
] as const;

export const SEEKER_SKILL_OPTIONS = [
  "Administrative",
  "Human Resources",
  "Digital Marketing",
  "Sales",
  "Business Development",
  "Accounts",
  "Finance",
  "Security",
  "IT and Engineering",
] as const;

export const JOB_TYPES = ["full-time", "part-time", "gig"] as const;

export type JobType = (typeof JOB_TYPES)[number];

export const COMPANY_NAME = "SwipeHire";
