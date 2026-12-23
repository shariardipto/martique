import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AtTheDoor } from "@/features/auth/at-the-door";
import { AuthLayout } from "@/features/auth/auth-layout";
import { LoginForm } from "@/features/auth/login-form";
import { canResetPassword } from "@/lib/auth/reset";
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
    <AuthLayout
      title="Pick up where you left off"
      text="Your purchases, downloads and saved products are waiting."
      sign="Log in"
      open="Come on in!"
      {...AtTheDoor}
    >
      <LoginForm next={next} notice={notice} forgot={canResetPassword()} />
    </AuthLayout>
  );
}
