import { notFound } from "next/navigation";
import { getUserOrganizations } from "@/lib/session";
import { SignOutButton } from "@/features/auth/components/sign-out-button";

export default async function OrgLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = await params;

  const orgs = await getUserOrganizations();
  const org = orgs.find((o) => o.slug === orgSlug);
  if (!org) notFound();

  return (
    <div>
      <header className="flex items-center justify-between border-b p-4">
        <span className="font-semibold">{org.name}</span>
        <SignOutButton />
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}