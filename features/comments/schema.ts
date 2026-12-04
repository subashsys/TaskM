import { z } from "zod";
import { LIMITS } from "@/lib/constants";

export const createCommentSchema = z.object({
  body: z.string().trim().min(1, "Comment cannot be empty").max(LIMITS.commentBody),
});

export const deleteCommentSchema = z.object({
  commentId: z.string().min(1),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type DeleteCommentInput = z.infer<typeof deleteCommentSchema>;