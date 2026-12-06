import Link from "next/link";
import { getSession } from "@/lib/session";
import { AcceptInvitationButton } from "@/features/members/components/accept-invitation-button";

export default async function AcceptInvitationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  const next = encodeURIComponent(`/accept-invitation/${id}`);

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-4 text-center">
        <h1 className="text-2xl font-semibold">You have been invited</h1>
        {session ? (
          <AcceptInvitationButton invitationId={id} />
        ) : (
          <>
            <p className="text-sm">Log in or sign up with the email that received the invitation.</p>
            <div className="flex justify-center gap-4 text-sm underline">
              <Link href={`/login?next=${next}`}>Log in</Link>
              <Link href={`/signup?next=${next}`}>Sign up</Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}