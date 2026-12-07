import { notFound } from "next/navigation";
import { getOrgMembership } from "@/lib/session";
import { can } from "@/lib/permission";
import { listComments } from "@/features/comments/queries";
import { CommentForm } from "@/features/comments/components/comment-form";
import { CommentList } from "@/features/comments/components/comment-list";

export default async function OrgHomePage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = await params;

  const ctx = await getOrgMembership(orgSlug);
  if (!ctx || !can(ctx.role, { comment: ["read"] })) notFound();

  const canCreate = can(ctx.role, { comment: ["create"] });
  const canDelete = can(ctx.role, { comment: ["delete"] });
  const comments = await listComments(ctx.org.id);

  return (
    <div className="max-w-xl space-y-6">
      {canCreate && <CommentForm orgSlug={orgSlug} />}
      <CommentList comments={comments} orgSlug={orgSlug} canDelete={canDelete} />
    </div>
  );
}