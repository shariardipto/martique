"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CameraSmiles } from "@/components/art/office";
import { TextAreaField, TextField } from "@/components/form/fields";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/product-card";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
import { useProfile } from "@/features/sellers/seller-application";
import { api } from "@/lib/api";
import { showErrors } from "@/lib/forms";
import type { Page, Product, Profile } from "@/lib/types";
import { useAction } from "../actions";
import { PageHeader, Panel } from "../parts";
import { ProfilePanels } from "../profile-form";

const url = z.url("Enter a full link, starting with https://").startsWith("https://", "The link must start with https://");
const link = z.union([z.literal(""), url]);
const storeSchema = z.object({
  description: z.string().trim().min(30, "Use at least 30 characters").max(600, "Use 600 characters or fewer"),
  contactEmail: z.union([z.literal(""), z.email("Enter a valid email address")]),
  links: z.object({ website: link, x: link, dribbble: link, github: link }),
});

function StoreForm({ store }: { store: NonNullable<Profile["store"]> }) {
  const save = useAction("Store saved");
  const form = useForm<z.infer<typeof storeSchema>>({
    resolver: zodResolver(storeSchema),
    defaultValues: {
      description: store.description,
      contactEmail: store.contactEmail ?? "",
      links: { website: "", x: "", dribbble: "", github: "", ...store.links },
    },
  });
  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={form.handleSubmit((body) => save.mutateAsync({ path: "/seller/store", body }).catch((error) => showErrors(form, error)))}
    >
      <TextAreaField form={form} name="description" label="Store description" rows={4} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField form={form} name="contactEmail" label="Contact email" type="email" optional hint="Shown on your public page." />
        <TextField form={form} name="links.website" label="Website" type="url" optional placeholder="https://" />
        <TextField form={form} name="links.x" label="X" type="url" optional placeholder="https://x.com/" />
        <TextField form={form} name="links.dribbble" label="Dribbble" type="url" optional placeholder="https://dribbble.com/" />
        <TextField form={form} name="links.github" label="GitHub" type="url" optional placeholder="https://github.com/" />
      </div>
      <Button type="submit" className="justify-self-start" disabled={save.isPending}>
        {save.isPending && <Loader2 className="animate-spin" />} Save store
      </Button>
    </form>
  );
}

const badgeSchema = z.object({
  legalName: z.string().trim().min(3, "Enter your full legal name").max(80),
  country: z.string().trim().min(2, "Enter your country").max(60),
  proofUrl: url,
  note: z.string().trim().max(400),
});

function BadgeForm() {
  const send = useAction("Verification request sent");
  const form = useForm<z.infer<typeof badgeSchema>>({
    resolver: zodResolver(badgeSchema),
    defaultValues: { legalName: "", country: "", proofUrl: "", note: "" },
  });
  return (
    <form
      noValidate
      className="mt-5 grid gap-5"
      onSubmit={form.handleSubmit((body) => send.mutateAsync({ path: "/seller/verification", method: "POST", body }).catch((error) => showErrors(form, error)))}
    >
      <TextField form={form} name="legalName" label="Legal name" autoComplete="name" />
      <TextField form={form} name="country" label="Country" autoComplete="country-name" />
      <TextField form={form} name="proofUrl" label="Proof link" type="url" placeholder="https://" hint="A page that connects you to your work, such as your portfolio or business profile." />
      <TextAreaField form={form} name="note" label="Note" optional rows={3} />
      <Button type="submit" className="justify-self-start" disabled={send.isPending}>
        {send.isPending && <Loader2 className="animate-spin" />} Ask for the badge
      </Button>
    </form>
  );
}

function Verification({ profile }: { profile: Profile }) {
  const request = profile.verification;
  if (profile.store?.verified) {
    return (
      <p className="flex items-center gap-2">
        <VerifiedBadge /> Your store has the verified badge.
      </p>
    );
  }
  if (request?.status === "pending") {
    return (
      <div className="grid gap-2">
        <StatusBadge status="pending" />
        <p>We&apos;re checking the information you sent.</p>
      </div>
    );
  }
  return (
    <>
      <p className="text-dim">Verified stores get a badge on their page. Only admins see what you send here.</p>
      {request?.status === "rejected" && (
        <p className="mt-4 rounded-md bg-danger-soft px-4 py-3 text-danger">
          <strong>Last request rejected:</strong> {request.reason}
        </p>
      )}
      <BadgeForm />
    </>
  );
}

export function SellerProfile() {
  const { data: profile } = useProfile();
  const slug = profile?.store?.slug;
  const { data: listings } = useQuery({
    queryKey: ["list", "public-store", slug],
    enabled: Boolean(slug),
    queryFn: ({ signal }) => api<Page<Product>>(`/products?seller=${slug}&sort=popular&limit=6`, { signal, guest: true }),
  });
  return (
    <>
      <PageHeader art={<CameraSmiles />}
        title="Profile"
        text="Your account, your store and how buyers see it."
        action={
          slug && (
            <Button asChild variant="outline">
              <Link href={`/sellers/${slug}`}>See your public page</Link>
            </Button>
          )
        }
      />
      <div className="grid gap-6">
        <ProfilePanels />
        {profile?.store && (
          <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
            <Panel title={profile.store.name}>
              <StoreForm key={profile.id} store={profile.store} />
            </Panel>
            <Panel title="Verified badge">
              <Verification profile={profile} />
            </Panel>
          </div>
        )}
        {listings && listings.data.length > 0 && (
          <section>
            <h2 className="mb-6 font-groovy text-3xl tracking-normal">Approved products</h2>
            <ProductGrid products={listings.data} eager />
          </section>
        )}
      </div>
    </>
  );
}
