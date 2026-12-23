"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { SelectField, TextAreaField, TextField } from "@/components/form/fields";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { assetTypes } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { messageOf, showErrors } from "@/lib/forms";
import { keptShopName } from "@/lib/shop-name";
import type { Profile } from "@/lib/types";

const schema = z.object({
  storeName: z.string().trim().min(3, "Use at least 3 characters").max(40, "Use 40 characters or fewer"),
  focus: z.string().min(1, "Choose what you'll sell"),
  portfolioUrl: z.union([z.literal(""), z.url("Enter a full link, starting with https://").startsWith("https://", "The link must start with https://")]),
  storeDescription: z.string().trim().min(30, "Use at least 30 characters").max(600, "Use 600 characters or fewer"),
});

export function useProfile() {
  const { user } = useUser();
  return useQuery({
    queryKey: ["me", user?.id],
    enabled: Boolean(user),
    queryFn: () => api<{ data: Profile }>("/me").then(({ data }) => data),
  });
}

function ApplicationForm({ before, onSent }: { before: Profile["application"]; onSent: () => void }) {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      storeName: before?.storeName ?? keptShopName(),
      focus: before?.focus && assetTypes.some(({ name }) => name === before.focus) ? before.focus : "",
      portfolioUrl: before?.portfolioUrl ?? "",
      storeDescription: before?.storeDescription ?? "",
    },
  });
  const { isSubmitting } = form.formState;
  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={form.handleSubmit(async (values) => {
        try {
          await api("/me/seller-application", { method: "POST", body: values });
          toast.success("Application sent", { description: "We'll look at it within two working days." });
          onSent();
        } catch (error) {
          showErrors(form, error);
        }
      })}
    >
      <TextField form={form} name="storeName" label="Store name" placeholder="The name buyers will see" />
      <SelectField form={form} name="focus" label="What will you mostly sell?" options={assetTypes.map(({ name }) => ({ value: name, label: name }))} />
      <TextField form={form} name="portfolioUrl" label="Portfolio link" type="url" optional placeholder="https://" hint="Applications with work we can look at are approved faster." />
      <TextAreaField form={form} name="storeDescription" label="Store description" rows={5} placeholder="Who you are, what you make and who it's for" />
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" />} Send application
      </Button>
    </form>
  );
}

/** Shows the right next step for guests, buyers, waiting applicants and sellers. */
export function SellerApplication() {
  const { user, loading } = useUser();
  const queries = useQueryClient();
  const profile = useProfile();
  const [again, setAgain] = useState(false);

  if (loading || (user && profile.isPending)) return <Skeleton className="h-96" />;
  if (!user) {
    const name = keptShopName();
    return (
      <div className="grid gap-4">
        <h2 className="text-2xl font-extrabold">Log in to apply</h2>
        <p className="text-dim">You need an account first. It takes less than a minute, and you can buy with it too.</p>
        {name && (
          <p>
            We&apos;ll keep the name <strong className="break-words">{name}</strong> ready for you.
          </p>
        )}
        <div className="mt-2 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/register?next=/become-a-seller">Create an account</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/login?next=/become-a-seller">Log in</Link>
          </Button>
        </div>
      </div>
    );
  }
  if (profile.isError) {
    return (
      <EmptyState title="We couldn't load your application" text={messageOf(profile.error)}>
        <Button variant="outline" onClick={() => profile.refetch()}>
          Try again
        </Button>
      </EmptyState>
    );
  }
  const { role, application } = profile.data!;
  if (role === "admin") return <p className="text-lg">Admin accounts can&apos;t open a store. Use a separate account to sell.</p>;
  if (role === "seller") {
    return (
      <div className="grid gap-4">
        <StatusBadge status="approved" />
        <h2 className="text-2xl font-extrabold">Your store is open</h2>
        <p className="text-dim">Add your first product, or see how your sales are going.</p>
        <Button asChild size="lg" className="justify-self-start">
          <Link href="/dashboard/seller">Open seller dashboard</Link>
        </Button>
      </div>
    );
  }
  if (application && !(application.status === "rejected" && again)) {
    return (
      <div className="grid gap-4">
        <StatusBadge status={application.status} />
        <h2 className="text-2xl font-extrabold">{application.storeName}</h2>
        <p className="text-dim">Sent {formatDate(application.submittedAt)}</p>
        <p>{application.storeDescription}</p>
        {application.status === "rejected" ? (
          <>
            <p className="rounded-md bg-danger-soft px-4 py-3 text-danger">
              <strong>Why it wasn&apos;t approved:</strong> {application.reason}
            </p>
            <Button size="lg" className="justify-self-start" onClick={() => setAgain(true)}>
              Apply again
            </Button>
          </>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <p>We&apos;re reading your application. You can keep shopping in the meantime.</p>
            <Button variant="outline" size="sm" disabled={profile.isFetching} onClick={() => profile.refetch()}>
              Check again
            </Button>
          </div>
        )}
      </div>
    );
  }
  return (
    <>
      <h2 className="mb-6 text-2xl font-extrabold">Apply to sell</h2>
      <ApplicationForm before={application} onSent={() => (setAgain(false), queries.invalidateQueries({ queryKey: ["me"] }))} />
    </>
  );
}
