"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { ProductArt } from "@/components/art/objects";
import { TextField } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { authClient, forgetToken } from "@/lib/auth/client";
import { registerSchema } from "@/lib/auth/validation";
import { leaveFor } from "@/lib/leave";
import { AuthLayout } from "./auth-layout";
import { GoogleButton } from "./google-button";
import { MemberCard } from "./member-card";
import { NewPasswordField } from "./password-field";
import { readAlong } from "./read-along";

/** `avatar`: the picture somebody new starts with. It's on the member card, and the profile page can change it. */
export function RegisterForm({ next, avatar }: { next: string; avatar: string }) {
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });
  const { name = "", email = "", password = "" } = useWatch({ control: form.control });
  const busy = form.formState.isSubmitting || form.formState.isSubmitSuccessful;

  const submit = form.handleSubmit(async (values) => {
    const { error } = await authClient.signUp.email({ ...values, image: avatar });
    if (error) {
      const taken = error.code?.startsWith("USER_ALREADY_EXISTS");
      const message = taken ? "This email already has an account. Log in instead." : error.message || "We couldn't create your account.";
      form.setError(taken ? "email" : "password", { message });
      toast.error(message);
      return;
    }
    forgetToken();
    leaveFor(next, "Welcome to Martique", "Your account is ready. You can change your picture in your profile.");
  });

  return (
    <AuthLayout
      title="Your shelf starts here"
      text="One account to buy, download, review and, if you like, sell."
      sign="Create your account"
      open="Come on in!"
      extra={<ProductArt kind="tiles" className="absolute bottom-[10.6rem] hidden w-40 min-[1400px]:block" />}
      art={<MemberCard {...{ avatar, name, email, password }} />}
    >
      <GoogleButton next={next} />
      <form
        onSubmit={submit}
        onFocus={readAlong}
        onInput={readAlong}
        data-done={form.formState.isSubmitSuccessful || undefined}
        noValidate
        className="grid gap-5"
      >
        <TextField form={form} name="name" label="Name" autoComplete="name" />
        <TextField form={form} name="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" />
        <NewPasswordField form={form} name="password" label="Password" />
        <Button type="submit" size="lg" disabled={busy}>
          {busy && <Loader2 className="animate-spin" />}
          {busy ? "Creating your account" : "Create account"}
        </Button>
      </form>
      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-brand brush">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
