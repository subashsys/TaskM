import { comments } from "./collections";

export async function listComments(organizationId: string) {
  return comments
    .find({ organizationId })
    .sort({ createdAt: -1 })
    .limit(100)
    .toArray();
}