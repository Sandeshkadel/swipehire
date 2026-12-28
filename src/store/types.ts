import type { Identity, IdentityKind } from "@/lib/utils";
import type { JobType } from "@/theme/tokens";
import type { Ionicons } from "@expo/vector-icons";

export type IconName = keyof typeof Ionicons.glyphMap;

export type Role = "seeker" | "company";
export type VerificationStatus = "unverified" | "pending" | "verified";

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  duration: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  year: string;
}

export interface SeekerProfile {
  name: string;
  dob: string;
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: string[];
  education: EducationEntry[];
  bio: string;
  headline: string;
}

export interface CompanyProfile {
  name: string;
  incorporationDate: string;
  phone: string;
  email: string;
  location: string;
  ownerName: string;
  ownerTitle: string;
  website: string;
}

export interface User {
  id: string;
  role: Role;
  identity: Identity;
  password: string;
  createdAt: string;
  onboardingStep: number;
  profileComplete: boolean;
  verification: VerificationStatus;
  location: string;
  isDemo?: boolean;
  seeker?: SeekerProfile;
  company?: CompanyProfile;
}

export interface Job {
  id: string;
  companyId: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  salaryMin: number;
  salaryMax: number;
  salaryUnit: "yr" | "hr";
  location: string;
  distanceKm: number;
  jobType: JobType;
  postedAt: string;
  immediateStart: boolean;
  benefits: string[];
  requirements: string[];
}

export interface Candidate {
  id: string;
  name: string;
  headline: string;
  skills: string[];
  bio: string;
  yearsExp: number;
  resumeScore: number;
  experience: ExperienceEntry[];
  education: EducationEntry[];
}

export type ApplicationStatus = "draft" | "sent" | "shortlisted" | "notSelected";

export interface Application {
  id: string;
  jobId: string;
  companyId: string;
  seekerId: string;
  status: ApplicationStatus;
  shortlistDraft: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  fromId: string;
  text: string;
  at: string;
  system?: boolean;
}

export interface SeekFilters {
  category: string | null;
  jobType: JobType | "all";
  radiusKm: number;
  immediateStart: boolean;
  location: string;
}

export interface AppState {
  hydrated: boolean;
  session: { userId: string } | null;
  users: Record<string, User>;
  jobs: Job[];
  candidates: Record<string, Candidate>;
  applications: Application[];
  threads: Record<string, Message[]>;
  filters: SeekFilters;
  pendingMatch: string | null;
  toast: { id: string; text: string; icon?: IconName } | null;
}

export type { Identity, IdentityKind };
