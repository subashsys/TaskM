import Link from "next/link";
import {
  getSession,
  getUserOrganizations,
  getUserInvitations,
} from "@/lib/session";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { AcceptInvitationButton } from "@/features/members/components/accept-invitation-button";
import { buttonVariants } from "@/components/ui/button";

export default async function DashboardPage() {
  const session = await getSession();
  const [orgs, { invitations, needsVerification }] = await Promise.all([
    getUserOrganizations(),
    getUserInvitations(),
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-8 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Hello, {session?.user.name}</h1>
        <SignOutButton />
      </header>

      {needsVerification && (
        <p className="rounded border p-3 text-sm">
          Verify your email to see invitations sent to you.
        </p>
      )}

      {invitations.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Invitations</h2>
          <ul className="divide-y rounded border">
            {invitations.map((inv) => (
              <li
                key={inv.id}
                className="flex items-center justify-between p-3 text-sm"
              >
                <span>
                  {inv.organizationName} as{" "}
                  <span className="capitalize">{inv.role}</span>
                </span>
                <AcceptInvitationButton invitationId={inv.id} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Your organizations</h2>
        {orgs.length === 0 ? (
          <p className="text-sm">
            You are not part of any organization yet. Create one, or ask an
            admin to invite you.
          </p>
        ) : (
          <ul className="divide-y rounded border">
            {orgs.map((org) => (
              <li key={org.id}>
                <Link
                  href={`/${org.slug}`}
                  className="block p-3 text-sm hover:bg-muted"
                >
                  {org.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link href="/onboarding" className={buttonVariants()}>
        Create organization
      </Link>
    </div>
  );
}