export const uid = () =>
  Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export type IdentityKind = "email" | "phone";

export interface Identity {
  kind: IdentityKind;
  value: string;
}

export function detectIdentity(value: string): Identity | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return { kind: "email", value: trimmed.toLowerCase() };
  }
  const phone = trimmed.replace(/[^+\d]/g, "");
  if (/^\+?\d{7,15}$/.test(phone)) {
    return { kind: "phone", value: phone };
  }
  return null;
}

export function identityMatches(a: Identity, b: Identity): boolean {
  return a.kind === b.kind && a.value.toLowerCase() === b.value.toLowerCase();
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 0) return "Just now";
  const m = Math.floor(diff / 60000);
  if (m < 1) return "Just now";
  if (m < 60) return m === 1 ? "1 min ago" : `${m} mins ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return h === 1 ? "1 hr ago" : `${h} hrs ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return d === 1 ? "1 day ago" : `${d} days ago`;
  const w = Math.floor(d / 7);
  if (w < 5) return w === 1 ? "1 week ago" : `${w} weeks ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function timeShort(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

export function timeGroup(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const startOfDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const day = Math.floor((startOfDay(now) - startOfDay(d)) / 86400000);
  if (day === 0) return "Today";
  if (day === 1) return "Yesterday";
  return d.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function hashNum(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100000;
  return h;
}

export function formatSalary(min: number, max: number, unit: "yr" | "hr" = "yr"): string {
  const f = (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`);
  const suffix = unit === "hr" ? "/hr" : "/yr";
  return `$${f(min)}–$${f(max)}${suffix}`;
}

export function hoursAgo(n: number): string {
  return new Date(Date.now() - n * 3600000).toISOString();
}

export function isValidEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

export function onlyLetters(value: string): string {
  return value.replace(/[^A-Za-z\s]/g, "").replace(/\s{2,}/g, " ");
}

export function maskPhone(phone: string): string {
  const p = phone.replace(/\D/g, "");
  if (p.length <= 4) return p;
  return p.slice(0, 4).padEnd(p.length, "•");
}

export function estimateNextBatch(): string {
  const rolls = ["2–3", "3–4", "4–6"];
  const pick = rolls[Math.floor(Math.random() * rolls.length)];
  return `New matching roles usually land in the next ${pick} hrs.`;
}
