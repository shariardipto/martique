import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Fold } from "@/components/art/people";
import { AuthLayout } from "@/features/auth/auth-layout";
import { LoginForm } from "@/features/auth/login-form";
import { getUser } from "@/lib/auth/server";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next: wanted, error } = await searchParams;
  const next = safeNext(wanted);
  if (await getUser()) redirect(next);
  const notice = error
    ? String(error).toLowerCase().includes("block")
      ? "Your account is blocked. Please contact support."
      : "That login didn't work. Please try again."
    : wanted
      ? "Log in to continue. We'll take you straight back."
      : undefined;
  return (
    <AuthLayout art={<Fold />} title="Pick up where you left off" text="Your purchases, downloads and saved products are waiting.">
      <LoginForm next={next} notice={notice} />
    </AuthLayout>
  );
}
