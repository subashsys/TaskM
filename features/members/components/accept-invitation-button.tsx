"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function AcceptInvitationButton({ invitationId }: { invitationId: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAccept() {
    setError("");
    setLoading(true);
    const { error } = await authClient.organization.acceptInvitation({ invitationId });
    setLoading(false);
    if (error) {
      setError(error.message ?? "Could not accept the invitation");
      return;
    }
    router.push("/dashboard");
    router.refresh()
  }

  return (
    <div className="space-y-2">
      <Button onClick={handleAccept} disabled={loading}>
        {loading ? "Joining..." : "Accept invitation"}
      </Button>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}