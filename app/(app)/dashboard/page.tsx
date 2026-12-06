import { redirect } from "next/navigation";
import { getSession, getUserOrganizations } from "@/lib/session";

export default async function DashboardPage() {
  const session = await getSession();
  const orgs = await getUserOrganizations();

  if (orgs.length === 0) redirect("/onboarding");

  const active =
    orgs.find((o) => o.id === session?.session.activeOrganizationId) ?? orgs[0];
  redirect(`/${active.slug}`);
}