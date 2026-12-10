import { notFound } from "next/navigation";
import { getUserOrganizations } from "@/lib/session";
import { sora } from "@/lib/fonts";
import { OrgTabs } from "@/components/org-tabs";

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
      <div className="border-b border-teal-100 px-5 pt-8 sm:px-8">
        <h1 className={`${sora.className} text-2xl font-bold tracking-tight sm:text-3xl`}>
          {org.name}
        </h1>
        <OrgTabs slug={org.slug} />
      </div>
      <div className="px-5 py-8 sm:px-8">{children}</div>
    </div>
  );
}