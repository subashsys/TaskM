"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { authClient } from "@/lib/auth-client";
import { sora } from "@/lib/fonts";
import { slugify } from "@/lib/slug";
import {
  createOrganizationSchema,
  type CreateOrganizationInput,
} from "@/features/organizations/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";

const labelClass = "text-base font-semibold text-teal-950";
const inputClass =
  "h-12 rounded-lg border-teal-200 bg-white text-base text-teal-950 focus-visible:border-teal-900 focus-visible:ring-2 focus-visible:ring-teal-900/30";

export function CreateOrganizationForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);

  const form = useForm<CreateOrganizationInput>({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: { name: "", slug: "" },
  });

  async function onSubmit(values: CreateOrganizationInput) {
    setServerError("");
    const { error } = await authClient.organization.create(values);
    if (error) {
      setServerError(error.message ?? "Could not create organization");
      return;
    }
    router.push(`/${values.slug}`);
    router.refresh(); // updates the organization list in the sidebar
  }

  return (
    <div className="rounded-2xl border border-teal-200 bg-white p-6 sm:p-8">
      <h1 className={`${sora.className} text-3xl font-bold tracking-tight text-teal-950`}>
        Create your organization
      </h1>

      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8">
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="name" className={labelClass}>
                  Organization name
                </FieldLabel>
                <Input
                  {...field}
                  id="name"
                  autoComplete="organization"
                  aria-invalid={fieldState.invalid}
                  className={inputClass}
                  onChange={(e) => {
                    field.onChange(e);
                    if (!slugEdited) {
                      form.setValue("slug", slugify(e.target.value), {
                        shouldValidate: true,
                      });
                    }
                  }}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="slug"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="slug" className={labelClass}>
                  URL name
                </FieldLabel>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-teal-700"
                  >
                    /
                  </span>
                  <Input
                    {...field}
                    id="slug"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-invalid={fieldState.invalid}
                    className={`${inputClass} pl-9`}
                    onChange={(e) => {
                      setSlugEdited(true);
                      field.onChange(e);
                    }}
                  />
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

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
            {form.formState.isSubmitting ? "Creating..." : "Create organization"}
          </Button>

          <Link
            href="/dashboard"
            className="text-base font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-600"
          >
            Back to dashboard
          </Link>
        </FieldGroup>
      </form>
    </div>
  );
}