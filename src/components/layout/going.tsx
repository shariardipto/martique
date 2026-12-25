"use client";

import type { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { OnItsWay } from "@/features/notices/on-its-way";
import { GOING } from "@/lib/use-go";

/** A page that is there sooner than this just appears. */
const PATIENCE = 350;
/** By then it isn't on its way any more, for example because the link led back to this page. */
const GIVE_UP = 15_000;

/** The page behind a link of ours that is another page than this one. */
function elsewhere(target: EventTarget | null) {
  const link = target instanceof Element ? target.closest<HTMLAnchorElement>("a[href]") : null;
  return link && link.origin === location.origin && link.pathname !== location.pathname && !link.target ? link.pathname + link.search : undefined;
}

/**
 * The way from one page to the next. The next page is fetched as soon as somebody points at a link or puts a finger on it, so it is often there when
 * they press. If it still takes a while, "On its way" covers the page they leave. A `loading.tsx` would do that too, but it also hides pages that
 * were opened from outside until all scripts have run, although everything on them has long arrived.
 */
export function Going() {
  const path = usePathname();
  const router = useRouter();
  const [from, setFrom] = useState<string>();

  useEffect(() => {
    let wait: ReturnType<typeof setTimeout> | undefined;
    let point: ReturnType<typeof setTimeout> | undefined;
    const stay = () => (clearTimeout(wait), setFrom(undefined));
    const cover = () => {
      setFrom(path);
      wait = setTimeout(stay, GIVE_UP);
    };
    const start = (href?: string) => {
      clearTimeout(wait);
      if (href && new URL(href, location.href).pathname !== location.pathname) wait = setTimeout(cover, PATIENCE);
    };
    // The router has taken the click by now, if it was one for this window.
    const click = (event: MouseEvent) => event.defaultPrevented && start(elsewhere(event.target));
    const going = (event: Event) => start((event as CustomEvent<string>).detail);
    const fetchSoon = (event: PointerEvent) => {
      clearTimeout(point);
      const href = elsewhere(event.target);
      if (!href || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
      point = setTimeout(() => router.prefetch(href, { kind: "full" as PrefetchKind }), event.pointerType === "touch" ? 0 : 90);
    };
    addEventListener("click", click);
    addEventListener(GOING, going);
    addEventListener("popstate", stay);
    addEventListener("pointerover", fetchSoon, { passive: true });
    return () => {
      stay();
      clearTimeout(point);
      removeEventListener("click", click);
      removeEventListener(GOING, going);
      removeEventListener("popstate", stay);
      removeEventListener("pointerover", fetchSoon);
    };
  }, [path, router]);

  if (from !== path) return null;
  return (
    <div className="fixed inset-0 z-30 animate-[fade-in_160ms]">
      <OnItsWay whole />
    </div>
  );
}
