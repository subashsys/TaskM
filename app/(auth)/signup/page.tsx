import { SignUpForm } from "@/features/auth/components/signup-form";
import { safeNext } from "@/lib/redirect";

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <SignUpForm next={safeNext(next)} />;
}