import { headers } from "next/headers";
import { auth } from "./auth";
import { can, type PermissionRequest } from "./permission";


export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function getUserOrganizations() {
  return auth.api.listOrganizations({ headers: await headers() });
}

export async function getOrgMembership(orgSlug: string) {
  const session = await getSession();
  if (!session) return null;

  const orgs = await getUserOrganizations();
  const org = orgs.find((o) => o.slug === orgSlug);
  if (!org) return null;

  const full = await auth.api.getFullOrganization({
    headers: await headers(),
    query: { organizationId: org.id },
  });
  const me = full?.members.find((m) => m.userId === session.user.id);
  if (!full || !me) return null;

  return { session, org: full, role: me.role };
}

export async function getUserInvitations() {
  try {
    const invitations = await auth.api.listUserInvitations({
      headers: await headers(),
    });
    return {
      invitations: invitations.filter((i) => i.status === "pending"),
      needsVerification: false,
    };
  } catch (e) {
    const code = (e as { body?: { code?: string } })?.body?.code;
    if (code === "EMAIL_VERIFICATION_REQUIRED_FOR_INVITATION") {
      return { invitations: [], needsVerification: true };
    }
    throw e; // any other error is a real problem, so don't hide it
  }
}

export async function getAuthorizedContext(
  orgSlug: string,
  request: PermissionRequest
) {
  const ctx = await getOrgMembership(orgSlug);
  if (!ctx || !can(ctx.role, request)) return null;

  return {
    userId: ctx.session.user.id,
    userName: ctx.session.user.name,
    organizationId: ctx.org.id,
    role: ctx.role,
  };
}