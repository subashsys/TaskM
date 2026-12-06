import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function Applayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/signin");
  return <>{children}</>;
}
