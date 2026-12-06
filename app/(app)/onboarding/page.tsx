import { CreateOrganizationForm } from "@/features/organizations/components/create-organization-form";

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <CreateOrganizationForm />
      </div>
    </main>
  );
}