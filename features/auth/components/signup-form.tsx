"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { authClient } from "@/lib/auth-client";
import { sora } from "@/lib/fonts";
import { signUpSchema, type SignUpInput } from "@/features/auth/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
] as const;

const labelClass = "text-base font-semibold text-teal-950";
const inputClass =
  "h-12 rounded-lg border-teal-200 bg-white text-base text-teal-950 focus-visible:border-teal-900 focus-visible:ring-2 focus-visible:ring-teal-900/30";

export function SignUpForm({ next }: { next: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  async function onSubmit(values: SignUpInput) {
    setServerError("");
    const { error } = await authClient.signUp.email(values);
    if (error) {
      setServerError(error.message ?? "Could not sign up");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-teal-200 bg-white p-6 sm:p-8">
      <h1 className={`${sora.className} text-3xl font-bold tracking-tight text-teal-950`}>
        Create your account
      </h1>

      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8">
        <FieldGroup>
          {fields.map((f) => (
            <Controller
              key={f.name}
              name={f.name}
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={f.name} className={labelClass}>
                    {f.label}
                  </FieldLabel>
                  <Input
                    {...field}
                    id={f.name}
                    type={f.type}
                    autoComplete={f.autoComplete}
                    aria-invalid={fieldState.invalid}
                    className={inputClass}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          ))}

          {serverError && (
            <p role="alert" className="text-base font-medium text-red-700">
              {serverError}
            </p>
          )}

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="h-12 w-full rounded-lg bg-teal-900 text-base font-semibold text-white hover:bg-teal-800"
          >
            {form.formState.isSubmitting ? "Creating..." : "Create account"}
          </Button>

          <p className="text-base text-teal-950">
            Already have an account?{" "}
            <Link
              href={`/signin?next=${encodeURIComponent(next)}`}
              className="font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-600"
            >
              Sign in
            </Link>
          </p>
        </FieldGroup>
      </form>
    </div>
  );
}