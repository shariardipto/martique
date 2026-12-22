"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { TextAreaField, TextField } from "@/components/form/fields";
import { ImageButton } from "@/components/form/image-button";
import { UserAvatar } from "@/components/layout/user-menu";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/features/sellers/seller-application";
import { authClient } from "@/lib/auth/client";
import { profileSchema, registerSchema } from "@/lib/auth/validation";
import { formatDate } from "@/lib/format";
import type { Profile } from "@/lib/types";
import { Async, Panel } from "./parts";

const schema = z.object({
  name: registerSchema.shape.name,
  image: registerSchema.shape.image.unwrap(),
  phone: profileSchema.shape.phone.unwrap().unwrap(),
  bio: profileSchema.shape.bio.unwrap().unwrap(),
});

function Form({ profile }: { profile: Profile }) {
  const queries = useQueryClient();
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: profile.name, image: profile.image ?? "", phone: profile.phone, bio: profile.bio },
  });
  const { name, image } = useWatch({ control: form.control });
  const { isSubmitting, isDirty } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    const { error } = await authClient.updateUser({ ...values, image: values.image || null });
    if (error) return void toast.error(error.message || "We couldn't save your profile. Please try again.");
    toast.success("Profile saved");
    form.reset(values);
    queries.invalidateQueries({ queryKey: ["me"] });
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="flex flex-wrap items-center gap-5">
        <UserAvatar name={name || profile.name} image={image} className="size-20 text-2xl" />
        <div className="flex flex-wrap gap-2">
          <ImageButton label="Change photo" onUploaded={(url) => form.setValue("image", url, { shouldDirty: true })} />
          {image && (
            <Button type="button" variant="ghost" onClick={() => form.setValue("image", "", { shouldDirty: true })}>
              Remove
            </Button>
          )}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField form={form} name="name" label="Name" autoComplete="name" />
        <TextField form={form} name="phone" label="Phone" type="tel" autoComplete="tel" optional placeholder="+880" />
      </div>
      <TextAreaField form={form} name="bio" label="Bio" optional placeholder="A sentence or two about you" />
      <Button type="submit" className="justify-self-start" disabled={isSubmitting || !isDirty}>
        {isSubmitting && <Loader2 className="animate-spin" />} Save profile
      </Button>
    </form>
  );
}

/** Role and status are shown, never edited. The API ignores them too. */
export function ProfilePanels() {
  const profile = useProfile();
  return (
    <Async query={profile}>
      {(data) => (
        <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
          <Panel title="Your details">
            <Form key={data.id} profile={data} />
          </Panel>
          <Panel title="Account">
            <dl>
              {[
                ["Email", <span key="email" className="break-all">{data.email}</span>],
                ["Role", <span key="role" className="capitalize">{data.role}</span>],
                ["Status", <StatusBadge key="status" status={data.status} />],
                ["Member since", formatDate(data.createdAt)],
              ].map(([name, value]) => (
                <div key={String(name)} className="flex items-center justify-between gap-6 border-t border-line py-3 first:border-0 first:pt-0">
                  <dt className="text-dim">{name}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            {data.role === "buyer" && (
              <div className="mt-4 rounded-lg bg-soft p-4">
                {data.application ? (
                  <p className="flex flex-wrap items-center justify-between gap-3">
                    <span>
                      Seller application: <strong>{data.application.storeName}</strong>
                    </span>
                    <StatusBadge status={data.application.status} />
                  </p>
                ) : (
                  <p>Do you make digital products yourself?</p>
                )}
                <Link href="/become-a-seller" className="mt-2 inline-block font-semibold underline underline-offset-4">
                  {data.application ? "See your application" : "Become a seller"}
                </Link>
              </div>
            )}
          </Panel>
        </div>
      )}
    </Async>
  );
}
