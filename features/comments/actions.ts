"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { getAuthorizedContext } from "@/lib/session";
import { comments } from "./collections";
import { createCommentSchema, deleteCommentSchema } from "./schema";

export type ActionResult = { ok: true } | { ok: false; error: string };

export async function createComment(
  orgSlug: string,
  input: unknown
): Promise<ActionResult> {
  const ctx = await getAuthorizedContext(orgSlug, { comment: ["create"] });
  if (!ctx) return { ok: false, error: "You are not allowed to do this." };

  const parsed = createCommentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0].message };
  }

  await comments.insertOne({
    organizationId: ctx.organizationId,
    authorId: ctx.userId,
    authorName: ctx.userName,
    body: parsed.data.body,
    createdAt: new Date(),
  });

  revalidatePath(`/${orgSlug}`);
  return { ok: true };
}

export async function deleteComment(
  orgSlug: string,
  input: unknown
): Promise<ActionResult> {
  const ctx = await getAuthorizedContext(orgSlug, { comment: ["delete"] });
  if (!ctx) return { ok: false, error: "You are not allowed to do this." };

  const parsed = deleteCommentSchema.safeParse(input);
  if (!parsed.success || !ObjectId.isValid(parsed.data.commentId)) {
    return { ok: false, error: "Invalid comment." };
  }

  await comments.deleteOne({
    _id: new ObjectId(parsed.data.commentId),
    organizationId: ctx.organizationId, // never delete across organizations
  });

  revalidatePath(`/${orgSlug}`);
  return { ok: true };
}