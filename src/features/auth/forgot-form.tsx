"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { TextField } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/client";
import { forgotSchema } from "@/lib/auth/validation";
import { readAlong } from "./read-along";

export function ForgotForm({ next }: { next: string }) {
  const form = useForm<z.infer<typeof forgotSchema>>({ resolver: zodResolver(forgotSchema), defaultValues: { email: "" } });
  const { isSubmitting, isSubmitSuccessful: sent } = form.formState;

  const submit = form.handleSubmit(async ({ email }) => {
    const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" });
    if (!error) return;
    const message = error.status === 429 ? "Please wait a minute before you ask again." : "We couldn't send the link. Please try again.";
    form.setError("email", { message });
    toast.error(message);
  });

  return (
    <>
      <form onSubmit={submit} onFocus={readAlong} onInput={readAlong} data-done={sent || undefined} noValidate>
        {sent ? (
          <div role="status">
            <p className="text-lg font-semibold">Check your email</p>
            <p className="mt-2">
              If <b className="font-semibold break-words">{form.getValues("email")}</b> has an account here, a link is on its way. It works for one hour.
            </p>
            <p className="mt-3 text-sm text-dim">Nothing there after a few minutes? Look in your spam folder too.</p>
            <Button type="button" variant="outline" className="mt-6 w-full" onClick={() => form.reset(undefined, { keepValues: true })}>
              Use another email or send it again
            </Button>
          </div>
        ) : (
          <div className="grid gap-5">
            <TextField form={form} name="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" />
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="animate-spin" />}
              {isSubmitting ? "Sending" : "Send me a link"}
            </Button>
          </div>
        )}
      </form>
      <p className="mt-6 text-center">
        Remembered it?{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-brand underline underline-offset-4">
          Log in
        </Link>
      </p>
    </>
  );
}
