import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Glow } from "@/components/art/people";
import { AuthLayout } from "@/features/auth/auth-layout";
import { RegisterForm } from "@/features/auth/register-form";
import { getUser } from "@/lib/auth/server";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const next = safeNext((await searchParams).next);
  if (await getUser()) redirect(next);
  return (
    <AuthLayout art={<Glow />} title="Your shelf starts here" text="One account to buy, download, review and, if you like, sell.">
      <RegisterForm next={next} />
    </AuthLayout>
  );
}
