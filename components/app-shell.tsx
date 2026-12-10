import { MobileMenu, SidebarContent, type SidebarOrg } from "./sidebar";

export function AppShell({
  userName,
  orgs,
  children,
}: {
  userName: string;
  orgs: SidebarOrg[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-teal-950 md:flex">
      <aside className="hidden w-64 shrink-0 md:block">
        <div className="sticky top-0 h-screen bg-teal-950 text-white">
          <SidebarContent userName={userName} orgs={orgs} />
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <MobileMenu userName={userName} orgs={orgs} />
        <main>{children}</main>
      </div>
    </div>
  );
}