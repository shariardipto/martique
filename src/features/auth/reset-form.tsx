"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { authClient, forgetToken } from "@/lib/auth/client";
import { resetSchema } from "@/lib/auth/validation";
import { leaveFor } from "@/lib/leave";
import { NewPasswordField } from "./password-field";
import { readAlong } from "./read-along";

/** Without a token the link was wrong, used or too old. */
export function ResetForm({ token }: { token?: string }) {
  const [old, setOld] = useState(!token);
  const form = useForm<z.infer<typeof resetSchema>>({ resolver: zodResolver(resetSchema), defaultValues: { password: "" } });
  const busy = form.formState.isSubmitting || form.formState.isSubmitSuccessful;

  const submit = form.handleSubmit(async ({ password }) => {
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    if (error) {
      if (error.code === "INVALID_TOKEN") setOld(true);
      const message = error.code === "INVALID_TOKEN" ? "This link doesn't work any more." : error.message || "We couldn't save your password. Please try again.";
      form.setError("password", { message });
      toast.error(message);
      return;
    }
    // Every login on every device has ended, this one too.
    forgetToken();
    leaveFor("/login", "Your password is changed", "Log in with the new one.");
  });

  if (old)
    return (
      <>
        <p className="text-lg font-semibold">This link doesn&apos;t work any more</p>
        <p className="mt-2 mb-6">A link works once, for one hour. Ask for a new one and we&apos;ll send it straight away.</p>
        <Button asChild size="lg" className="w-full">
          <Link href="/forgot-password">Send me a new link</Link>
        </Button>
      </>
    );

  return (
    <form onSubmit={submit} onFocus={readAlong} onInput={readAlong} data-done={form.formState.isSubmitSuccessful || undefined} noValidate className="grid gap-5">
      <NewPasswordField form={form} name="password" label="New password" />
      <Button type="submit" size="lg" disabled={busy}>
        {busy && <Loader2 className="animate-spin" />}
        {busy ? "Saving" : "Save new password"}
      </Button>
    </form>
  );
}
