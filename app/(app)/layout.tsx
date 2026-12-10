import { redirect } from "next/navigation";
import { getSession, getUserOrganizations } from "@/lib/session";
import { AppShell } from "@/components/app-shell";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/signin");

  const orgs = await getUserOrganizations();

  return (
    <AppShell
      userName={session.user.name}
      orgs={orgs.map((o) => ({ id: o.id, name: o.name, slug: o.slug }))}
    >
      {children}
    </AppShell>
  );
}