import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/features/auth/register-form";
import { getUser } from "@/lib/auth/server";
import { randomAvatar } from "@/lib/avatars";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const next = safeNext((await searchParams).next);
  if (await getUser()) redirect(next);
  return <RegisterForm next={next} avatar={randomAvatar()} />;
}
