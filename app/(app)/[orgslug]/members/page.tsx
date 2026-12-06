// app/(app)/[orgSlug]/members/page.tsx
import { notFound } from "next/navigation";
import { getOrgMembership } from "@/lib/session";
import { InviteMemberForm } from "@/features/members/components/invite-member-form";

export default async function MembersPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = await params;
  const ctx = await getOrgMembership(orgSlug);
  if (!ctx) notFound();

  const { org, role } = ctx;
  const canInvite = role === "owner" || role === "admin";
  const pending = org.invitations.filter((i) => i.status === "pending");

  return (
    <div className="max-w-xl space-y-8">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Members</h2>
        <ul className="divide-y rounded border">
          {org.members.map((m) => (
            <li key={m.id} className="flex justify-between p-3 text-sm">
              <span>{m.user.name} ({m.user.email})</span>
              <span className="capitalize">{m.role}</span>
            </li>
          ))}
        </ul>
      </section>

      {canInvite && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Invite someone</h2>
          <InviteMemberForm organizationId={org.id} />

          {pending.length > 0 && (
            <ul className="divide-y rounded border">
              {pending.map((i) => (
                <li key={i.id} className="flex justify-between p-3 text-sm">
                  <span>{i.email}</span>
                  <span className="capitalize">{i.role} (pending)</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}