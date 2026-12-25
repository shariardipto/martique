import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthLayout } from "@/features/auth/auth-layout";
import { AtTheDoor } from "@/features/auth/at-the-door";
import { ForgotForm } from "@/features/auth/forgot-form";
import { canResetPassword } from "@/lib/auth/reset";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Forgot your password?", robots: { index: false } };

export default async function ForgotPasswordPage({ searchParams }: PageProps<"/forgot-password">) {
  const next = safeNext((await searchParams).next);
  if (!canResetPassword()) notFound();
  return (
    <AuthLayout title="Lost your key?" text="It happens. Tell us your email and we'll send you a link." sign="Forgot password" open="Link sent!" {...AtTheDoor}>
      <ForgotForm next={next} />
    </AuthLayout>
  );
}
