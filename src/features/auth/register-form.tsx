"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { ProductArt } from "@/components/art/objects";
import { TextField } from "@/components/form/fields";
import { imageProblem, uploadImage } from "@/components/form/image-button";
import { Button } from "@/components/ui/button";
import { authClient, forgetToken } from "@/lib/auth/client";
import { passwordRules, registerSchema } from "@/lib/auth/validation";
import { leaveFor } from "@/lib/leave";
import { cn } from "@/lib/utils";
import { AuthLayout } from "./auth-layout";
import { GoogleButton } from "./google-button";
import { MemberCard } from "./member-card";
import { readAlong } from "./read-along";

export function RegisterForm({ next }: { next: string }) {
  const picker = useRef<HTMLInputElement>(null);
  const [pickerId, rulesId] = [useId(), useId()];
  const [photo, setPhoto] = useState<{ file: File; preview: string } | null>(null);
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", image: "", password: "" },
  });
  const { name = "", email = "", image = "", password = "" } = useWatch({ control: form.control });
  const busy = form.formState.isSubmitting || form.formState.isSubmitSuccessful;

  useEffect(() => () => void (photo && URL.revokeObjectURL(photo.preview)), [photo]);

  const submit = form.handleSubmit(async ({ image: link, ...values }) => {
    const { error } = await authClient.signUp.email({ ...values, ...(link && !photo && { image: link }) });
    if (error) {
      const taken = error.code?.startsWith("USER_ALREADY_EXISTS");
      const message = taken ? "This email already has an account. Log in instead." : error.message || "We couldn't create your account.";
      form.setError(taken ? "email" : "password", { message });
      toast.error(message);
      return;
    }
    forgetToken();
    if (photo) {
      // The upload needs a login, so it happens right after signing up.
      const uploaded = await uploadImage(photo.file).catch(() => null);
      if (uploaded) await authClient.updateUser({ image: uploaded });
      else toast.warning("Your photo didn't upload. You can add it in your profile.");
    }
    leaveFor(next, "Welcome to Martique", "Your account is ready.");
  });

  return (
    <AuthLayout
      title="Your shelf starts here"
      text="One account to buy, download, review and, if you like, sell."
      sign="Create your account"
      open="Come on in!"
      extra={<ProductArt kind="tiles" className="absolute bottom-[10.6rem] hidden w-40 min-[1400px]:block" />}
      art={<MemberCard {...{ name, email, password }} image={photo?.preview ?? (/^https:\/\/./.test(image) ? image : null)} picker={pickerId} />}
    >
      <GoogleButton next={next} />
      <form
        onSubmit={submit}
        onFocus={readAlong}
        onInput={readAlong}
        data-done={form.formState.isSubmitSuccessful || undefined}
        noValidate
        className="grid gap-4"
      >
        <TextField form={form} name="name" label="Name" autoComplete="name" />
        <TextField form={form} name="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" />

        <div>
          {photo ? (
            <div className="grid gap-2">
              <span className="text-[0.95rem] font-semibold">Profile photo</span>
              <div className="flex h-11 items-center justify-between gap-2 rounded-md border border-ink/25 pl-3.5">
                <span className="truncate">{photo.file.name}</span>
                <Button type="button" variant="ghost" size="icon" aria-label="Remove photo" onClick={() => setPhoto(null)}>
                  <X />
                </Button>
              </div>
            </div>
          ) : (
            <TextField
              form={form}
              name="image"
              label="Profile photo"
              type="url"
              optional
              placeholder="https://"
              hint={
                <>
                  Paste an image link, or{" "}
                  <button type="button" className="font-semibold text-brand underline underline-offset-4" onClick={() => picker.current?.click()}>
                    upload a photo
                  </button>
                </>
              }
            />
          )}
          <input
            ref={picker}
            id={pickerId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              const problem = imageProblem(file);
              if (problem) toast.error(problem);
              else setPhoto({ file, preview: URL.createObjectURL(file) });
            }}
          />
        </div>

        <div className="grid gap-2">
          <TextField form={form} name="password" label="Password" type="password" autoComplete="new-password" aria-describedby={rulesId} />
          <ul id={rulesId} className="flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem] text-dim sm:gap-x-4 sm:text-sm">
            {passwordRules.map(({ label, test }) => {
              const done = test(password);
              return (
                <li key={label} className={cn("flex items-center gap-1.5", done && "font-medium text-success")}>
                  <Check className={cn("size-4", !done && "opacity-25")} aria-hidden />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
        <Button type="submit" size="lg" disabled={busy}>
          {busy && <Loader2 className="animate-spin" />}
          {busy ? "Creating your account" : "Create account"}
        </Button>
      </form>
      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-brand underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
