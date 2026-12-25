"use client";

import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { BubbleRing, CreatorFace, MoonRing } from "@/components/art/creators";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { facesOf } from "@/features/sellers/looks";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
import { plural } from "@/lib/format";
import type { Store } from "@/lib/types";
import { cn } from "@/lib/utils";

/** How long a creator keeps the turn on computers. */
const TURN = 3400;

/** Where the moons of each bubble go, in degrees. They leave the small balls of the bubble alone. */
const places = [
  [-96, -150, 158],
  [-152, -94, -36],
  [-104, -158, 150],
  [-162, -110, -58],
];

/** Middle of the pipe on the left that blows the bubbles, in vw from the left. */
const PIPE = 6.7;

/** `x`: how far a bubble has flown from that pipe. The one that goes farthest leaves first. */
function flight(index: number, count: number, columns: number) {
  const row = Math.floor(index / columns);
  const inRow = Math.min(columns, count - row * columns);
  const wide = 74 / Math.max(columns, 4 - (columns === 3 && count > 4 ? 1 : 0));
  const x = 50 + ((index % columns) - (inRow - 1) / 2) * wide - PIPE;
  return { "--x": `${-x.toFixed(2)}vw`, "--y": `${(4.4 - row * 30).toFixed(1)}vw`, "--late": inRow - 1 - (index % columns) + row * 2 } as CSSProperties;
}

const firstSentence = (text: string) => text.match(/^[^]+?[.!?](?=\s|$)/)?.[0] ?? text;

const Portrait = ({ store, face }: { store: Store; face: number }) => (
  <>
    {store.image && <AvatarImage src={store.image} alt="" className="object-cover" />}
    <AvatarFallback>
      <CreatorFace look={face} className="size-full" />
    </AvatarFallback>
  </>
);

/**
 * Computers show every creator at once, and they take turns to show what they sell. Phones and tablets show one of them big: press a small face
 * on the pipe, or swipe, and that creator flies up. It works without scripts too: then the first one is there.
 */
export function CreatorBubbles({ stores }: { stores: Store[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const last = useRef(0);
  const held = useRef(false);
  const touch = useRef<[number, number]>(undefined);
  const faceOf = facesOf(stores);
  const count = stores.length;
  const columns = count > 4 && count < 7 ? 3 : 4;

  useEffect(() => {
    const wide = matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    let timer: ReturnType<typeof setInterval> | undefined;
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry?.isIntersecting && count > 1) timer = setInterval(() => wide.matches && !held.current && setAt((now) => (now + 1) % count), TURN);
    });
    seen.observe(root.current!);
    return () => {
      clearInterval(timer);
      seen.disconnect();
    };
  }, [count]);

  // On phones the new bubble comes up from its place on the pipe, and the old one goes back to its own.
  useLayoutEffect(() => {
    const from = last.current;
    last.current = at;
    if (from === at || !matchMedia("(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)").matches) return;
    const parts = (name: string) => root.current!.querySelectorAll<HTMLElement>(`[data-part=${name}]`);
    const way = (index: number) => {
      const bubble = parts("bubble")[index]!;
      bubble.getAnimations().forEach((animation) => animation.cancel());
      const [a, b] = [bubble, parts("seat")[index]!].map((part) => part.getBoundingClientRect()) as [DOMRect, DOMRect];
      return [bubble, `translate(${b.x + b.width / 2 - a.x - a.width / 2}px, ${b.y + b.height / 2 - a.y - a.height / 2}px) scale(${b.width / a.width / 0.75})`] as const;
    };
    const [old, down] = way(from);
    old.animate([{ visibility: "visible" }, { visibility: "visible", transform: down }], { duration: 340, easing: "cubic-bezier(0.5, 0, 0.8, 0.6)" });
    const [next, up] = way(at);
    next.animate([{ transform: up }, { transform: "none" }], { duration: 680, easing: "cubic-bezier(0.3, 1.3, 0.5, 1)" });
  }, [at]);

  const start = ({ touches }: TouchEvent) => {
    const finger = touches[0];
    touch.current = finger && [finger.clientX, finger.clientY];
  };
  const end = ({ changedTouches }: TouchEvent) => {
    const finger = changedTouches[0];
    if (!finger || !touch.current) return;
    const [x, y] = [finger.clientX - touch.current[0], finger.clientY - touch.current[1]];
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) setAt((at + (x < 0 ? 1 : -1) + count) % count);
  };

  return (
    <div ref={root}>
      <ul
        onPointerLeave={() => (held.current = false)}
        onTouchStart={start}
        onTouchEnd={end}
        className="touch-pan-y max-lg:grid max-lg:justify-items-center max-lg:*:[grid-area:1/1] lg:flex lg:flex-wrap lg:justify-center lg:gap-y-[4vw]"
      >
        {stores.map((store, index) => (
          <li
            key={store.slug}
            data-turn={index === at ? "on" : ""}
            style={flight(index, count, columns)}
            onPointerEnter={({ pointerType }) => {
              if (pointerType !== "mouse") return;
              held.current = true;
              setAt(index);
            }}
            onFocus={() => {
              held.current = true;
              setAt(index);
            }}
            onBlur={() => (held.current = false)}
            className={cn(
              "creator group relative flex flex-col items-center text-center [--b:min(74vw,19rem)] sm:max-lg:[--b:min(42vw,19rem)] max-lg:invisible max-lg:w-full max-lg:data-[turn=on]:visible sm:max-lg:flex-row sm:max-lg:justify-center sm:max-lg:gap-12 sm:max-lg:text-left lg:px-2 lg:[--b:17vw]",
              columns === 3 ? "lg:w-1/3" : "lg:w-1/4",
            )}
          >
            <div className="blown-words order-2 mt-4 max-w-88 sm:max-lg:max-w-64 md:max-lg:max-w-80 lg:flex lg:flex-1 lg:flex-col lg:items-center max-lg:on:animate-[say_420ms_160ms_ease-out_backwards] lg:mt-5 lg:max-w-[16.5vw]">
              <h3 className="text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-balance wrap-anywhere lg:text-[clamp(1.15rem,1.65vw,2.4rem)]">
                <Link href={`/sellers/${store.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline focus-visible:decoration-[3px] focus-visible:underline-offset-4">
                  {store.name}
                </Link>
                {store.verified && <VerifiedBadge className="ml-2 inline-flex align-[-0.12em]" />}
              </h3>
              <p className="mt-2 line-clamp-3 font-medium text-dim lg:mb-auto lg:text-[clamp(1rem,1.15vw,1.5rem)] lg:leading-snug">{firstSentence(store.description)}</p>
              <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-semibold sm:max-lg:justify-start lg:text-[clamp(0.95rem,1.05vw,1.4rem)]">
                {store.ratingCount > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <Star aria-hidden className="size-[1.15em] fill-[#ffc65c] text-[#ffc65c]" />
                    <span className="sr-only">Rated</span> {store.rating.toFixed(1)} <span className="sr-only">out of 5,</span>
                  </span>
                )}
                <span>{plural(store.productCount, "product")}</span>
              </p>
              <Button asChild variant="outline" className="mt-5 lg:hidden">
                <span aria-hidden>
                  Visit the shop <ArrowRight />
                </span>
              </Button>
              <span aria-hidden className="mt-3 hidden items-center gap-1.5 font-semibold text-[#ffc65c] underline-offset-4 group-hover:underline lg:inline-flex lg:text-[clamp(0.95rem,1.05vw,1.4rem)]">
                Visit the shop <ArrowRight className="size-[1.1em] transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
            {/* Above the words, whose link covers the whole card: the moons are links of their own. */}
            <div className="blown pointer-events-none relative z-10 order-1 size-[var(--b)] shrink-0">
              {/* The bubble rolls one way, the face in it the other. Its best sellers are its moons. */}
              <div data-part="bubble" className="relative isolate size-full transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] lg:on:scale-105">
                {store.works?.length > 0 && (
                  <ul aria-label={`Best sellers of ${store.name}`}>
                    {store.works.map((work, i) => (
                      <li key={work.slug} style={{ "--at": `${places[index % 4]![i]}deg`, "--i": i } as CSSProperties} className="moon absolute top-1/2 left-1/2 size-[27%] on:pointer-events-auto">
                        <Link href={`/products/${work.slug}`} title={work.name} aria-label={work.name} className="relative block size-full rounded-full transition-transform duration-300 outline-none hover:scale-112 focus-visible:scale-112 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand">
                          <span className="absolute inset-[7%] overflow-hidden rounded-full bg-[#efe8db]">
                            <Image src={work.thumbnail} alt="" fill sizes="(min-width: 1024px) 5vw, 84px" className="object-cover" />
                          </span>
                          <MoonRing look={index} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <Avatar className="roll absolute inset-[17%] size-[66%] overflow-hidden [--roll:10deg]">
                  <Portrait store={store} face={faceOf(store.slug)} />
                </Avatar>
                <BubbleRing look={index} className="roll [--roll:-20deg]" />
              </div>
            </div>
          </li>
        ))}
      </ul>

      {count > 1 && (
        <div role="group" aria-label="Choose a creator" style={{ "--cell": `min(5.6rem, calc((100vw - 1.25rem) / ${count}))` } as CSSProperties} className="relative mt-10 flex justify-center lg:hidden">
          <span aria-hidden className="absolute bottom-0 left-1/2 h-8 w-screen -translate-x-1/2 border-y-[3px] border-char bg-linear-to-b from-[#b7b3e2] to-[#4e4aa3] after:absolute after:inset-x-0 after:top-1.5 after:h-1 after:bg-white/45" />
          {stores.map((store, index) => (
            <button
              key={store.slug}
              type="button"
              aria-pressed={index === at}
              aria-label={`Show ${store.name}`}
              onClick={() => setAt(index)}
              className="group/seat relative flex w-[var(--cell)] flex-col items-center pb-7 outline-none"
            >
              <span data-part="seat" className="relative z-10 -mb-1 block aspect-square w-[min(3.6rem,86%)]">
                <span className="block size-full rounded-full border-[3px] border-char bg-[#efe8db] shadow-[0_0_0_4px_var(--ring)] transition-transform delay-300 duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-focus-visible/seat:outline-3 group-focus-visible/seat:outline-offset-6 group-focus-visible/seat:outline-brand group-active/seat:scale-90 group-aria-pressed/seat:scale-0 group-aria-pressed/seat:delay-0 group-aria-pressed/seat:duration-150" style={{ "--ring": ["#ffc65c", "#8f8bc8", "#f28bae", "#ff8f61"][index % 4] } as CSSProperties}>
                  <Avatar className="size-full overflow-hidden after:hidden">
                    <Portrait store={store} face={faceOf(store.slug)} />
                  </Avatar>
                </span>
              </span>
              <span aria-hidden className="h-3.5 w-[min(3.4rem,82%)] rounded-[3px] border-[3px] border-char bg-linear-to-b from-[#fbbdd3] to-[#e25a87] transition-colors group-aria-pressed/seat:from-[#ffe1a3] group-aria-pressed/seat:to-[#ffb640]" />
              <span aria-hidden className="h-4 w-[min(2.4rem,58%)] border-x-[3px] border-char bg-linear-to-r from-[#c3c0e8] to-[#5a57ab]" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
