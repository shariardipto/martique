"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { SearchForm } from "@/components/shared/search-form";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { assetTypes } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { BRAND_HUE, setHue } from "@/theme/hue";

const Turntable = dynamic(() => import("@/components/three/turntable"), { ssr: false });

export function Hero() {
  const router = useRouter();
  const still = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLElement>(null);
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
    <section ref={root} className="relative flex flex-col overflow-hidden bg-stage lg:min-h-[calc(100svh-4.5rem)]">
      <div className={cn(container, "pointer-events-none relative z-10 flex flex-1 flex-col justify-center pt-10 lg:py-12")}>
        <div className="pointer-events-auto max-w-[43rem] lg:w-1/2">
          <h1 className="text-[clamp(2.6rem,5.3vw,5.2rem)] leading-[0.98] font-extrabold tracking-[-0.02em]">
            Digital goods you can almost pick up
          </h1>
          <p className="mt-6 max-w-[23rem] text-lg">
            Templates, UI kits, code, art and books by independent creators. Pay once and download straight away.
          </p>
          <SearchForm className="mt-8 max-w-xl lg:max-w-[29rem]" />
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button asChild size="lg">
              <Link href="/explore">Explore products</Link>
            </Button>
            <Link href="/become-a-seller" className="font-semibold underline underline-offset-4">
              Sell your own work
            </Link>
          </div>
        </div>
      </div>

      <div className="relative h-[21rem] sm:h-[28rem] lg:absolute lg:inset-0 lg:h-auto">
        <div className="absolute inset-0 grid place-items-center opacity-20 lg:left-1/2" aria-hidden>
          <LogoMark className="h-32" />
        </div>
        {wanted && (
          <Turntable
            items={assetTypes}
            index={index}
            onIndex={show}
            onOpen={({ slug }) => router.push(`/explore?category=${slug}`)}
            still={still}
            onReady={() => setDrawn(true)}
            className="absolute inset-0 bg-stage"
          />
        )}
        <picture className={cn("pointer-events-none absolute inset-0 transition-opacity duration-300 lg:hidden", drawn && "opacity-0")}>
          {/* Nothing to download on large screens. */}
          <source media="(min-width: 1024px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
          <img src="/shelf.webp" alt="" fetchPriority="high" className="size-full object-cover" />
        </picture>
      </div>

      <div className={cn(container, "relative z-10 pb-8")}>
        <div className="flex items-center gap-3 border-t-2 border-ink pt-4">
          <Button variant="ghost" size="icon-sm" aria-label="Previous type" onClick={() => show(index - 1)}>
            <ArrowLeft />
          </Button>
          <div
            role="tablist"
            aria-label="Product types"
            className="flex flex-1 gap-1 overflow-x-auto [scrollbar-width:none]"
            onKeyDown={(event) => {
              const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (!move) return;
              event.preventDefault();
              show(index + move);
              const tabs = event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]");
              tabs[(index + move + tabs.length) % tabs.length]?.focus();
            }}
          >
            {assetTypes.map(({ slug, name }, i) => (
              <button
                key={slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                tabIndex={i === index ? 0 : -1}
                onClick={() => show(i)}
                className="rounded-md px-3.5 py-2 font-medium whitespace-nowrap transition-colors hover:bg-ink/8 aria-selected:bg-ink aria-selected:text-surface"
              >
                {name}
              </button>
            ))}
          </div>
          <Button variant="ghost" size="icon-sm" aria-label="Next type" onClick={() => show(index + 1)}>
            <ArrowRight />
          </Button>
          <Link
            href={`/explore?category=${current.slug}`}
            className="hidden font-semibold whitespace-nowrap underline underline-offset-4 md:block"
          >
            See all {current.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
