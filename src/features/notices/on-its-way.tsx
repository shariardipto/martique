"use client";

import { RunningBox } from "@/components/art/notices";
import { SideStars, Stars } from "@/components/art/scenery";
import { cn } from "@/lib/utils";

/**
 * Shown the moment somebody clicks a link, until the page is there. The sky is there at once, because most pages start with it, and the box only
 * appears when the wait is long enough to notice. All of it works before any script has loaded.
 */
export function OnItsWay({ whole }: { whole?: boolean }) {
  return (
    <div role="status" className={cn("night relative grid place-items-center overflow-hidden bg-stage px-5", whole ? "min-h-svh" : "min-h-[calc(100svh-4.5rem)]")}>
      <Stars clear className="hidden sm:block" />
      <SideStars />
      <div className="relative -mt-16 text-center animate-[at-last_250ms_220ms_both]">
        <RunningBox className="mx-auto w-52 sm:w-60" />
        <p className="mt-6 font-groovy text-2xl sm:text-3xl">
          On its way<span className="sr-only">. The page is loading.</span>
        </p>
        <p className="mt-2.5 h-7 animate-[at-last_400ms_7s_both]">
          This takes longer than usual.{" "}
          <a href="" className="font-semibold underline underline-offset-4">
            Load it again
          </a>
        </p>
      </div>
    </div>
  );
}
