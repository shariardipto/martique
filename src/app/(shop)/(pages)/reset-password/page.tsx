import type { Metadata } from "next";
import { AuthLayout } from "@/features/auth/auth-layout";
import { AtTheDoor } from "@/features/auth/at-the-door";
import { ResetForm } from "@/features/auth/reset-form";

// The address holds the token, so it is not told to any other site.
export const metadata: Metadata = { title: "Choose a new password", robots: { index: false }, referrer: "no-referrer" };

export default async function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  const { token, error } = await searchParams;
  return (
    <AuthLayout title="A brand new key" text="Choose a password you don't use anywhere else. Fold won't look." sign="New password" open="All set!" {...AtTheDoor}>
      <ResetForm token={typeof token === "string" && !error ? token : undefined} />
    </AuthLayout>
  );
}
