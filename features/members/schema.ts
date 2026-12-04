import { z } from "zod";
import { ASSIGNABLE_ROLES } from "@/lib/constants";

export const inviteMemberSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  role: z.enum(ASSIGNABLE_ROLES),
});

export type InviteMemberInput = z.infer<typeof inviteMemberSchema>;