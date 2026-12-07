import type { WithId } from "mongodb";
import type { CommentDoc } from "../type";
import { DeleteCommentButton } from "./delete-comment-button";

export function CommentList({
  comments,
  orgSlug,
  canDelete,
}: {
  comments: WithId<CommentDoc>[];
  orgSlug: string;
  canDelete: boolean;
}) {
  if (comments.length === 0) {
    return <p className="text-sm">No comments yet.</p>;
  }

  return (
    <ul className="divide-y rounded border">
      {comments.map((c) => (
        <li key={c._id.toString()} className="flex justify-between gap-4 p-3">
          <div className="space-y-1">
            <p className="text-sm font-medium">
              {c.authorName}{" "}
              <span className="font-normal text-muted-foreground">
                {new Intl.DateTimeFormat("en", {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(c.createdAt)}
              </span>
            </p>
            <p className="whitespace-pre-wrap text-sm">{c.body}</p>
          </div>
          {canDelete && (
            <DeleteCommentButton orgSlug={orgSlug} commentId={c._id.toString()} />
          )}
        </li>
      ))}
    </ul>
  );
}