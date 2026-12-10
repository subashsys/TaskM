"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sora } from "@/lib/fonts";
import { SignOutButton } from "@/features/auth/components/sign-out-button";

export type SidebarOrg = { id: string; name: string; slug: string };

type Props = { userName: string; orgs: SidebarOrg[]; onNavigate?: () => void };

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white";

function NavLink({
  href,
  active,
  onNavigate,
  children,
}: {
  href: string;
  active: boolean;
  onNavigate?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`block border-l-4 py-2.5 pl-4 pr-3 text-base ${focus} ${
        active
          ? "border-emerald-400 font-semibold text-white"
          : "border-transparent text-teal-50 hover:border-teal-600 hover:text-white"
      }`}
    >
      <span className="block truncate">{children}</span>
    </Link>
  );
}

export function SidebarContent({ userName, orgs, onNavigate }: Props) {
  const pathname = usePathname();
  const inOrg = (slug: string) =>
    pathname === `/${slug}` || pathname.startsWith(`/${slug}/`);

  return (
    <div className="flex h-full flex-col">
      <nav aria-label="Workspace" className="flex-1 overflow-y-auto py-6">
        <NavLink href="/dashboard" active={pathname === "/dashboard"} onNavigate={onNavigate}>
          Home
        </NavLink>

        <h2 className={`${sora.className} mt-8 px-5 pb-2 text-sm font-semibold text-teal-200`}>
          Organizations
        </h2>
        {orgs.length === 0 ? (
          <p className="px-5 py-2 text-base text-teal-100">No organizations yet.</p>
        ) : (
          <ul>
            {orgs.map((org) => (
              <li key={org.id}>
                <NavLink href={`/${org.slug}`} active={inOrg(org.slug)} onNavigate={onNavigate}>
                  {org.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        <Link
          href="/onboarding"
          onClick={onNavigate}
          className={`mt-2 block py-2.5 pl-5 text-base font-semibold text-emerald-400 hover:underline ${focus}`}
        >
          Create organization
        </Link>
      </nav>

      <div className="border-t border-teal-800 p-5">
        <p className="truncate text-base font-semibold">{userName}</p>
        <SignOutButton
          className={`mt-1 min-h-11 text-base text-teal-50 hover:underline ${focus}`}
        />
      </div>
    </div>
  );
}

export function MobileMenu(props: Omit<Props, "onNavigate">) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-teal-950 text-white md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((o) => !o)}
        className={`flex h-14 w-full items-center px-5 text-base font-semibold ${focus}`}
      >
        {open ? "Close menu" : "Menu"}
      </button>
      {open && (
        <div id="mobile-nav" className="border-t border-teal-800">
          <SidebarContent {...props} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}