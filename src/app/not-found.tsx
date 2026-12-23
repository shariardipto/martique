import { FoldSearching } from "@/components/art/people";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { container } from "@/components/shared/section";
import { NoticePage } from "@/components/shared/notice-page";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="night sky min-h-svh bg-stage">
      <div className={`${container} flex h-18 items-center`}>
        <Logo />
      </div>
      <NoticePage
        art={<FoldSearching />}
        title="This frame is empty"
        text="The page you're looking for was moved, or never existed."
      >
        <Button asChild>
          <Link href="/">Go home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/explore">Explore products</Link>
        </Button>
      </NoticePage>
    </div>
  );
}
