export type Strength = "weak" | "fair" | "strong" | "very-strong";

export interface PasswordRule {
  id: string;
  label: string;
  test: (p: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", label: "At least 8 characters", test: (p) => p.length >= 8 },
  { id: "upper", label: "One uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { id: "lower", label: "One lowercase letter", test: (p) => /[a-z]/.test(p) },
  { id: "number", label: "One number", test: (p) => /\d/.test(p) },
  { id: "special", label: "One special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export const STRENGTH_COLORS: Record<Strength, string> = {
  "weak": "#FF5A5F",
  "fair": "#F5A623",
  "strong": "#6BCB77",
  "very-strong": "#2FD193",
};

export function passwordStrength(p: string): {
  passed: Set<string>;
  score: number;
  label: Strength;
  color: string;
} {
  const passed = new Set(PASSWORD_RULES.filter((r) => r.test(p)).map((r) => r.id));
  const count = passed.size;
  const label: Strength =
    count <= 2 ? "weak" : count === 3 ? "fair" : count === 4 ? "strong" : "very-strong";
  return { passed, score: count, label, color: STRENGTH_COLORS[label] };
}
