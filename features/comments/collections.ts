import { db } from "@/lib/db";
import type { CommentDoc } from "./type";

export const comments = db.collection<CommentDoc>("comment");

comments.createIndex({ organizationId: 1, createdAt: -1 }).catch(console.error); // Fast lookup of "one organization's comments, newest first".// Safe to repeat: Mongo ignores it if the index already exists.