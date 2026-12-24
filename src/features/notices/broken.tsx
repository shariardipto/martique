"use client";

import { Copy, Loader2, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { toast } from "sonner";
import { FallenShelf } from "@/components/art/notices";
import { SideStars, Stars } from "@/components/art/scenery";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface BrokenProps {
  error: unknown;
  retry: () => void;
}

/** How often somebody tried again on the same address. A new try makes a new page, so it is kept out here. */
const tries = { path: "", count: 0 };

/** After an update of the site, a tab that was open before asks for files that are gone. Only loading the page again helps, and once is enough. */
const outdated = (error: unknown) => error instanceof Error && (error.name === "ChunkLoadError" || /load(ing)? (css )?chunk|dynamically imported module|importing a module script/i.test(error.message));
const RELOADED = "martique:reloaded";

const online = {
  watch: (changed: () => void) => {
    addEventListener("online", changed);
    addEventListener("offline", changed);
    return () => {
      removeEventListener("online", changed);
      removeEventListener("offline", changed);
    };
  },
  now: () => navigator.onLine,
};

/**
 * A page broke. The shelf comes down, and "Try again" puts it back up while the page loads once more. `inside`: in the dashboard, where the menu and
 * a light background are already there.
 */
export function Broken({ error, retry, inside }: BrokenProps & { inside?: boolean }) {
  const [loading, start] = useTransition();
  const [lifting, setLifting] = useState(false);
  const busy = loading || lifting;
  const [fallen, setFallen] = useState(false);
  const connected = useSyncExternalStore(online.watch, online.now, () => true);
  const again = tries.path === (typeof location === "undefined" ? "" : location.pathname) ? tries.count : 0;
  const code = error instanceof Error && "digest" in error ? String(error.digest) : "";

  useEffect(() => {
    console.error(error);
    if (outdated(error) && Date.now() - Number(sessionStorage.getItem(RELOADED) ?? 0) > 60_000) {
      sessionStorage.setItem(RELOADED, String(Date.now()));
      location.reload();
      return;
    }
    const wait = setTimeout(() => setFallen(true), 450);
    return () => clearTimeout(wait);
  }, [error]);

  const tryAgain = () => {
    tries.count = again + 1;
    tries.path = location.pathname;
    // The new try takes this page away at once, so Bit gets a moment to put the shelf back first.
    setLifting(true);
    setTimeout(
      () => {
        setLifting(false);
        start(() => retry());
      },
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 750,
    );
  };
  // The connection is back: no need to ask for a click.
  const waited = useRef(false);
  useEffect(() => {
    if (connected && waited.current) start(() => retry());
    waited.current = !connected;
  }, [connected, retry]);

  const title = connected ? "Something fell off the shelf" : "You're offline";
  const text = !connected
    ? "Check your internet connection. When it's back, this page loads by itself."
    : again > 1
      ? "It still doesn't load. The problem is probably on our side. Please come back in a few minutes, or tell us about it."
      : "This page didn't load properly. Try again, that often helps.";

  return (
    <section className={cn("relative overflow-hidden", inside ? "py-6" : "night grid min-h-[78svh] content-center bg-stage pt-6 pb-16 sm:pt-10 sm:pb-24")}>
      {!inside && (
        <>
          <Stars clear className="hidden sm:block" />
          <SideStars />
        </>
      )}
      <div className={cn(container, "relative")}>
        <div data-turn={busy || !fallen ? "on" : "off"} className={cn("mx-auto w-[112%] max-sm:-mx-[6%]", inside ? "max-w-[38rem]" : "max-w-[46rem]")}>
          <FallenShelf fixing={busy} />
        </div>
        <div className="mx-auto max-w-2xl text-center" role="alert">
          <h1 className={cn("mt-6 text-balance", inside ? "text-[clamp(1.9rem,4vw,2.8rem)]" : "text-[clamp(2.3rem,6vw,4rem)]", "leading-[1]")}>{title}</h1>
          <p className="mx-auto mt-3.5 max-w-lg text-lg text-balance">{text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={tryAgain} disabled={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <RotateCcw />}
              {busy ? "Putting it back" : "Try again"}
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={inside ? "/dashboard" : "/"}>{inside ? "Dashboard home" : "Go home"}</Link>
            </Button>
          </div>
          {(again > 0 || code) && connected && (
            <p className="mt-7 text-dim">
              Still broken?{" "}
              <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">
                Tell us
              </Link>
              {code && (
                <>
                  {" "}
                  and add this code:{" "}
                  <button
                    type="button"
                    aria-label={`Copy the code ${code}`}
                    className="inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 font-semibold text-ink tabular-nums underline decoration-dotted underline-offset-4"
                    onClick={() =>
                      navigator.clipboard.writeText(code).then(
                        () => toast.success("Code copied"),
                        () => toast.error("Your browser didn't let us copy it"),
                      )
                    }
                  >
                    {code} <Copy aria-hidden className="size-4" />
                  </button>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
