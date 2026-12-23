"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { TextField } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { authClient, forgetToken } from "@/lib/auth/client";
import { loginSchema } from "@/lib/auth/validation";
import { leaveFor } from "@/lib/leave";
import { GoogleButton } from "./google-button";
import { readAlong } from "./read-along";

/** `forgot`: people can ask for a new password. */
export function LoginForm({ next, notice, forgot }: { next: string; notice?: string; forgot: boolean }) {
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const busy = form.formState.isSubmitting || form.formState.isSubmitSuccessful;

  const submit = form.handleSubmit(async (values) => {
    const { error } = await authClient.signIn.email(values);
    if (error) {
      const message =
        error.status === 401 ? "The email or password is wrong." : error.message || "We couldn't log you in. Please try again.";
      form.setError("password", { message });
      toast.error(message);
      return;
    }
    forgetToken();
    leaveFor(next, "Welcome back");
  });

  return (
    <>
      {notice && <p className="mb-5 rounded-md bg-warning-soft px-4 py-3 font-medium text-warning">{notice}</p>}
      <GoogleButton next={next} />
      <form
        onSubmit={submit}
        onFocus={readAlong}
        onInput={readAlong}
        data-done={form.formState.isSubmitSuccessful || undefined}
        noValidate
        className="grid gap-5"
      >
        <TextField form={form} name="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" />
        <div className="grid gap-2">
          <TextField form={form} name="password" label="Password" type="password" autoComplete="current-password" />
          {forgot && (
            <Link href={`/forgot-password?next=${encodeURIComponent(next)}`} className="justify-self-end text-sm font-semibold text-brand underline underline-offset-4">
              Forgot password?
            </Link>
          )}
        </div>
        <Button type="submit" size="lg" disabled={busy}>
          {busy && <Loader2 className="animate-spin" />}
          {busy ? "Logging in" : "Log in"}
        </Button>
      </form>
      <p className="mt-6 text-center">
        New to Martique?{" "}
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-brand underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </>
  );
}
