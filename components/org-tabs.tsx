"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function OrgTabs({ slug }: { slug: string }) {
  const pathname = usePathname();
  const tabs = [
    { label: "Board", href: `/${slug}`, active: pathname === `/${slug}` },
    { label: "Members", href: `/${slug}/members`, active: pathname.startsWith(`/${slug}/members`) },
  ];

  return (
    <nav aria-label="Organization" className="-mb-px mt-6 flex gap-6">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          aria-current={t.active ? "page" : undefined}
          className={`inline-flex min-h-11 items-center border-b-2 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900 ${
            t.active
              ? "border-teal-900 font-semibold text-teal-950"
              : "border-transparent font-medium text-teal-800 hover:border-teal-300"
          }`}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}