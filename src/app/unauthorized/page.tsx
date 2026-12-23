import type { Metadata } from "next";
import { Bit } from "@/components/art/people";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { container } from "@/components/shared/section";
import { NoticePage } from "@/components/shared/notice-page";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "No access" };

export default function Unauthorized() {
  return (
    <div className="night sky min-h-svh bg-stage">
      <div className={`${container} flex h-18 items-center`}>
        <Logo />
      </div>
      <NoticePage
        art={<Bit />}
        title="This shelf isn't yours"
        text="Your account doesn't have access to that page. Try your own dashboard, or log in with another account."
      >
        <Button asChild>
          <Link href="/dashboard">My dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Go home</Link>
        </Button>
      </NoticePage>
    </div>
  );
}
