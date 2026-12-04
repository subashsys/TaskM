import { z } from "zod";
import { LIMITS } from "@/lib/constants";

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(LIMITS.orgName),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(LIMITS.slug)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;