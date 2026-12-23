import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Doorman } from "@/components/art/door";
import { ProductArt } from "@/components/art/objects";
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
    <AuthLayout
      title="Pick up where you left off"
      text="Your purchases, downloads and saved products are waiting."
      sign="Log in"
      open="Come on in!"
      art={<Doorman className="absolute right-3 bottom-full -mb-[2.3rem] w-[36vw] max-w-36 lg:right-full lg:bottom-0 lg:mr-12 lg:mb-0 lg:w-64 lg:max-w-none xl:w-80" />}
      extra={
        <div className="absolute bottom-[10.6rem] hidden items-end gap-5 xl:flex">
          <ProductArt kind="browser" className="w-44" />
          <ProductArt kind="book" className="hidden w-32 min-[1400px]:block" />
        </div>
      }
    >
      <LoginForm next={next} notice={notice} />
    </AuthLayout>
  );
}
