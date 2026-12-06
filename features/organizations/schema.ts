// features/organizations/schema.ts
import { z } from "zod";
import { LIMITS, RESERVED_SLUGS } from "@/lib/constants";

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(LIMITS.orgName),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "At least 2 characters")
    .max(LIMITS.slug)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens")
    .refine(
      (s) => !(RESERVED_SLUGS as readonly string[]).includes(s),
      "This name is reserved"
    ),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;