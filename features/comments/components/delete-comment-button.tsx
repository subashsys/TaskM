"use client";

import { useState, useTransition } from "react";
import { deleteComment } from "../actions";
import { Button } from "@/components/ui/button";

export function DeleteCommentButton({
  orgSlug,
  commentId,
}: {
  orgSlug: string;
  commentId: string;
}) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Delete this comment?")) return;
    setError("");
    startTransition(async () => {
      const result = await deleteComment(orgSlug, { commentId });
      if (!result.ok) setError(result.error);
    });
  }

  return (
    <div>
      <Button variant="ghost" size="sm" disabled={pending} onClick={handleDelete}>
        {pending ? "Deleting..." : "Delete"}
      </Button>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}