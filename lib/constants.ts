// src/lib/constants.ts
export const ROLES = ["owner", "admin", "member"] as const;
export const ASSIGNABLE_ROLES = ["admin", "member"] as const; // owner is never invited, creation of org aafai owner

export const LIMITS = {
  commentBody: 2000,
  orgName: 80,
  slug: 40,
  passwordMin: 6,
  passwordMax: 100,
} as const;

export const RESERVED_SLUGS = [
  "login", "signup", "dashboard", "onboarding",
  "api", "admin", "settings", "accept-invitation",
] as const;