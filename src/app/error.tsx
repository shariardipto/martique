"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Bit } from "@/components/art/people";
import { Stars } from "@/components/art/scenery";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="night relative grid min-h-svh place-items-center bg-stage px-5 text-center">
      <Stars />
      <div className="relative">
        <Bit className="mx-auto w-52" />
        <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">Something fell off the shelf</h1>
        <p className="mx-auto mt-4 max-w-md text-lg">
          This page didn&apos;t load properly. Try again, and if it keeps happening, tell us through the contact page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant="outline">
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
