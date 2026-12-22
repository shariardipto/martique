"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { TextField } from "@/components/form/fields";
import { imageProblem, uploadImage } from "@/components/form/image-button";
import { UserAvatar } from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import { authClient, forgetToken } from "@/lib/auth/client";
import { passwordRules, registerSchema } from "@/lib/auth/validation";
import { cn } from "@/lib/utils";
import { GoogleButton } from "./google-button";

export function RegisterForm({ next }: { next: string }) {
  const router = useRouter();
  const picker = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<{ file: File; preview: string } | null>(null);
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", image: "", password: "" },
  });
  const { name = "", image = "", password = "" } = useWatch({ control: form.control });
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
    toast.success("Welcome to Martique", { description: "Your account is ready." });
    router.replace(next);
    router.refresh();
  });

  return (
    <>
      <h2 className="mb-6 text-2xl font-extrabold">Create your account</h2>
      <GoogleButton next={next} />
      <form onSubmit={submit} noValidate className="grid gap-5">
        <TextField form={form} name="name" label="Name" autoComplete="name" />
        <TextField form={form} name="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" />

        <div className="flex items-start gap-4">
          <UserAvatar name={name || "You"} image={photo?.preview ?? (/^https:\/\//.test(image) ? image : null)} className="mt-7 size-14" />
          {photo ? (
            <div className="grid flex-1 gap-2">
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
              className="flex-1"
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

        <TextField
          form={form}
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          hint={
            <ul className="grid gap-1">
              {passwordRules.map(({ label, test }) => {
                const done = test(password);
                return (
                  <li key={label} className={cn("flex items-center gap-2", done && "text-success")}>
                    <Check className={cn("size-4", !done && "opacity-25")} aria-hidden />
                    {label}
                  </li>
                );
              })}
            </ul>
          }
        />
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
    </>
  );
}
