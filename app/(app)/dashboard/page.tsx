import Link from "next/link";
import {
  getSession,
  getUserOrganizations,
  getUserInvitations,
} from "@/lib/session";
import { sora } from "@/lib/fonts";
import { AcceptInvitationButton } from "@/features/members/components/accept-invitation-button";

const h2 = `${sora.className} text-xl font-semibold sm:text-2xl`;
const primary =
  "inline-flex min-h-12 items-center justify-center rounded-lg bg-teal-900 px-6 text-base font-semibold text-white hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900";
const outline =
  "inline-flex min-h-12 items-center justify-center rounded-lg border border-teal-900 px-6 text-base font-semibold text-teal-900 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900";

export default async function DashboardPage() {
  const session = await getSession();
  const [orgs, { invitations, needsVerification }] = await Promise.all([
    getUserOrganizations(),
    getUserInvitations(),
  ]);

  const active = orgs.find((o) => o.id === session?.session.activeOrganizationId);

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <h1 className={`${sora.className} text-3xl font-bold tracking-tight sm:text-4xl`}>
        Hello, {session?.user.name}
      </h1>

      <div className="mt-10 space-y-12">
        {needsVerification && (
          <p className="rounded-lg border border-teal-200 p-4 text-base">
            Verify your email to see invitations sent to you.
          </p>
        )}

        {active && (
          <Link
            href={`/${active.slug}`}
            className="flex min-h-14 items-center rounded-xl bg-emerald-400 px-6 py-4 text-lg font-semibold text-teal-950 hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-950"
          >
            Continue in {active.name}
          </Link>
        )}

        {invitations.length > 0 && (
          <section>
            <h2 className={h2}>Invitations</h2>
            <ul className="mt-4 divide-y divide-teal-100 rounded-xl border border-teal-200">
              {invitations.map((inv) => (
                <li
                  key={inv.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                >
                  <span className="text-lg">
                    {inv.organizationName} as{" "}
                    <span className="font-semibold capitalize">{inv.role}</span>
                  </span>
                  <AcceptInvitationButton invitationId={inv.id} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className={h2}>Your organizations</h2>
          {orgs.length === 0 ? (
            <div className="mt-4">
              <p className="text-lg">
                You are not part of any organization yet.{" "}
                {invitations.length > 0
                  ? "Accept an invitation above, or create your own."
                  : "Create one, or ask an admin to invite you."}
              </p>
              <Link href="/onboarding" className={`${primary} mt-6`}>
                Create organization
              </Link>
            </div>
          ) : (
            <>
              <ul className="mt-4 divide-y divide-teal-100 rounded-xl border border-teal-200">
                {orgs.map((org) => (
                  <li key={org.id}>
                    <Link
                      href={`/${org.slug}`}
                      className="flex items-center justify-between px-5 py-4 text-lg font-medium hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-900"
                    >
                      <span className="truncate">{org.name}</span>
                      <span className="ml-4 shrink-0 text-base font-semibold text-teal-800">
                        Open
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/onboarding" className={`${outline} mt-6`}>
                Create organization
              </Link>
            </>
          )}
        </section>
      </div>
    </div>
  );
}