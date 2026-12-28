import type { Job, SeekFilters, User } from "@/store/types";
import { CATEGORIES, JOB_TYPES } from "@/theme/tokens";
import { formatSalary, timeAgo } from "./utils";

export function jobTypeMeta(type: Job["jobType"]) {
  switch (type) {
    case "full-time":
      return { icon: "briefcase-outline", label: "Full-time" };
    case "part-time":
      return { icon: "time-outline", label: "Part-time" };
    case "gig":
      return { icon: "flash-outline", label: "Gig / Flex" };
  }
}

export function distanceLabel(km: number, location: string): string {
  if (km <= 0) return `${location} · Remote`;
  return `${location} · ${km < 1 ? "<1" : km} km away`;
}

export function jobSalary(job: Job): string {
  return formatSalary(job.salaryMin, job.salaryMax, job.salaryUnit);
}

export function companyVerified(company: User | null): boolean {
  return company?.verification === "verified";
}

export function matchScore(job: Job, seekerSkills: string[], filters: SeekFilters): number {
  let score = 0;
  if (filters.category && job.category === filters.category) score += 100;
  if (filters.jobType !== "all" && job.jobType === filters.jobType) score += 30;
  if (filters.immediateStart && job.immediateStart) score += 20;
  const overlap = job.skills.filter((s) => seekerSkills.includes(s)).length;
  score += overlap * 15;
  score += Math.max(0, 40 - job.distanceKm);
  score += Math.max(0, 24 - Date.now() / 3600000 + 0.001); // recency handled in sort
  return score;
}

export function applyFilters(jobs: Job[], filters: SeekFilters, seekerSkills: string[]): Job[] {
  return jobs
    .filter((j) => {
      if (filters.category && j.category !== filters.category) return false;
      if (filters.jobType !== "all" && j.jobType !== filters.jobType) return false;
      if (filters.immediateStart && !j.immediateStart) return false;
      if (j.distanceKm > filters.radiusKm && !(j.distanceKm === 0)) return false;
      return true;
    })
    .sort((a, b) => {
      const sa = matchScore(a, seekerSkills, filters);
      const sb = matchScore(b, seekerSkills, filters);
      if (sa !== sb) return sb - sa;
      return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
    });
}

export const CATEGORY_ICONS: Record<string, string> = {
  "Animal Care": "paw-outline",
  "Art/Media/Design": "color-palette-outline",
  "Bar Staff": "wine-outline",
  "Barista": "cafe-outline",
  "Chef & Cook": "restaurant-outline",
  "Child Care": "happy-outline",
  "Cleaning": "sparkles-outline",
  "Construction & Trades": "hammer-outline",
  "Customer Service": "chatbubbles-outline",
  "Driver & Delivery": "car-outline",
  "Hospitality": "bed-outline",
  "Retail": "bag-handle-outline",
  "Warehouse": "cube-outline",
  "Remote/Office": "laptop-outline",
};

export { CATEGORIES, JOB_TYPES };
export { timeAgo };
