"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Bag, Cloud, Cursor, Fold, Pencil, Ribbon, Wave } from "@/components/brand/doodles";
import { SearchForm } from "@/components/shared/search-form";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { assetTypes } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { BRAND_HUE, setHue } from "@/theme/hue";

const Turntable = dynamic(() => import("@/components/three/turntable"), { ssr: false });

/** Starts with a warm colour, the shop's own. */
const FIRST = Math.max(0, assetTypes.findIndex(({ hue }) => Math.abs(hue - BRAND_HUE) < 30));

export function Hero() {
  const router = useRouter();
  const still = useReducedMotion() ?? false;
  const [index, setIndex] = useState(FIRST);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLElement>(null);
  const types = useRef<HTMLDivElement>(null);
  const current = assetTypes[index]!;
  const [wanted, setWanted] = useState(false);
  const [drawn, setDrawn] = useState(false);

  // Words and search first. Computers build the 3D shelf as soon as the page is quiet.
  // Phones show a picture of it until the first touch or scroll, because building it is heavy work for them.
  useEffect(() => {
    const start = () => setWanted(true);
    if (matchMedia("(min-width: 1024px)").matches) {
      const timer = setTimeout(start, 150);
      return () => clearTimeout(timer);
    }
    const signs = ["pointerdown", "touchstart", "scroll", "keydown"] as const;
    signs.forEach((sign) => window.addEventListener(sign, start, { once: true, passive: true }));
    const timer = setTimeout(start, 7000);
    return () => {
      signs.forEach((sign) => window.removeEventListener(sign, start));
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    setHue(current.hue);
  }, [current.hue]);
  useEffect(() => () => setHue(BRAND_HUE), []);

  // On phones the row scrolls sideways, so bring the chosen type to the middle.
  useEffect(() => {
    const row = types.current;
    const tab = row?.children[index] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  }, [index, still]);

  // Turns by itself until the visitor takes over or scrolls away.
  useEffect(() => {
    if (touched || still || !drawn) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "visible" && window.scrollY < 200) {
        setIndex((value) => (value + 1) % assetTypes.length);
      }
    }, 5200);
    return () => clearInterval(timer);
  }, [touched, still, drawn]);

  const show = (next: number) => {
    setTouched(true);
    setIndex((next + assetTypes.length) % assetTypes.length);
  };

  return (
    <section ref={root} className="night sky-big relative flex flex-col overflow-hidden bg-stage">
      <svg viewBox="0 0 1440 1040" preserveAspectRatio="xMidYMin slice" aria-hidden className="pointer-events-none absolute inset-0 size-full">
        <Ribbon points={[[-140, 150], [40, 335], [300, 480], [620, 505], [930, 452], [1170, 458], [1325, 585], [1320, 750], [1230, 880], [1290, 1010], [1560, 1070]]} />
        <Ribbon width={17} points={[[1010, -90], [1080, 60], [1180, 190], [1290, 170], [1330, 40], [1400, -90]]} />
      </svg>
      <Cloud className="absolute top-14 -left-16 hidden w-60 lg:block" />
      <Cloud hue={45} className="absolute top-[21rem] -right-14 hidden w-56 lg:block" />
      <Bag className="absolute top-16 left-[15%] hidden w-24 motion-safe:animate-[bob_6s_ease-in-out_infinite] xl:block" />
      <Pencil className="absolute top-[23rem] left-[11%] hidden w-24 motion-safe:animate-[bob_5s_.8s_ease-in-out_infinite] lg:block" />
      <Cursor className="absolute top-32 right-[21%] hidden w-16 motion-safe:animate-[bob_7s_.4s_ease-in-out_infinite] xl:block" />

      <div className={cn(container, "pointer-events-none relative z-10 flex flex-col items-center pt-10 text-center sm:pt-14")}>
        <p className="font-semibold sm:text-lg">Made by independent creators</p>
        <h1 className="mt-3 max-w-[15ch] text-[clamp(3.1rem,7.4vw,6.7rem)] leading-[0.94]">Digital goods you can almost pick up</h1>
        <div className="pointer-events-auto mt-8 flex w-full flex-col items-center gap-6">
          <SearchForm className="w-full max-w-xl" />
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" variant="outline">
              <Link href="/explore">Explore products</Link>
            </Button>
            <Button asChild size="lg">
              <Link href="/become-a-seller">Sell your own work</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-[1] -mt-2 h-[20rem] sm:h-[25rem] lg:-mt-6 lg:h-[29rem]">
        {wanted && (
          <Turntable
            items={assetTypes}
            index={index}
            onIndex={show}
            onOpen={({ slug }) => router.push(`/explore?category=${slug}`)}
            still={still}
            onReady={() => setDrawn(true)}
            className="absolute inset-0"
          />
        )}
        <picture className={cn("pointer-events-none absolute inset-0 transition-opacity duration-300 lg:hidden", drawn && "opacity-0")}>
          {/* Nothing to download on large screens. */}
          <source media="(min-width: 1024px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
          <img src="/shelf.webp" alt="" fetchPriority="high" className="size-full object-cover" />
        </picture>
      </div>

      <Wave className="relative z-[2] -mt-14 -mb-px sm:-mt-24" />
      <div className="day relative z-10 bg-paper pt-2 pb-4">
        <Fold className="absolute bottom-full left-[6%] z-10 -mb-8 hidden w-32 motion-safe:animate-[bob_5s_ease-in-out_infinite] xl:block" />
        <div className={cn(container, "flex flex-col items-center gap-4")}>
          <div
            ref={types}
            role="tablist"
            aria-label="Product types"
            className="relative -mx-5 flex max-w-[100vw] gap-1.5 self-stretch overflow-x-auto px-7 [mask-image:linear-gradient(90deg,transparent,#000_1.75rem,#000_calc(100%-1.75rem),transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:[mask-image:none]"
            onKeyDown={(event) => {
              const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (!move) return;
              event.preventDefault();
              show(index + move);
              const tabs = event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]");
              tabs[(index + move + tabs.length) % tabs.length]?.focus();
            }}
          >
            {assetTypes.map(({ slug, name, hue }, i) => (
              <button
                key={slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                tabIndex={i === index ? 0 : -1}
                onClick={() => show(i)}
                className="flex shrink-0 items-center gap-2 rounded-full border-2 border-transparent px-3.5 py-2 font-medium whitespace-nowrap lg:max-xl:px-2.5 lg:max-xl:text-[0.92rem] transition-colors hover:bg-ink/8 aria-selected:border-ink aria-selected:bg-pop"
              >
                <span
                  aria-hidden
                  style={{ "--h": hue } as React.CSSProperties}
                  className="hued size-3 rounded-full border-2 border-outline bg-pop"
                />
                {name}
              </button>
            ))}
          </div>
          {/* The link keeps one width, so the arrows stay under the pointer. */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon-sm" aria-label="Previous type" onClick={() => show(index - 1)}>
              <ArrowLeft />
            </Button>
            <Link
              href={`/explore?category=${current.slug}`}
              className="min-w-56 text-center font-semibold whitespace-nowrap underline underline-offset-4"
            >
              See all {current.name}
            </Link>
            <Button variant="ghost" size="icon-sm" aria-label="Next type" onClick={() => show(index + 1)}>
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
