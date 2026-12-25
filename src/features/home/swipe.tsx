"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

/** On phones and tablets: a row that moves under your finger, with a small control panel below it. On computers it does nothing, everything is in view there. */
export function Swipe({ count, what, children }: { count: number; what: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const items = () => [...track.current!.querySelectorAll<HTMLElement>("li")];
  const middle = (item: HTMLElement) => item.offsetLeft + item.offsetWidth / 2;

  const follow = () => {
    const { scrollLeft, clientWidth } = track.current!;
    const here = items().map((item) => Math.abs(middle(item) - scrollLeft - clientWidth / 2));
    setAt(here.indexOf(Math.min(...here)));
  };
  const go = (to: number) => {
    const item = items()[Math.max(0, Math.min(count - 1, to))]!;
    track.current!.scrollTo({ left: middle(item) - track.current!.clientWidth / 2, behavior: "smooth" });
  };

  const key = "grid size-11 place-items-center rounded-full border-[3px] border-char bg-[#ffc65c] transition active:translate-y-0.5 disabled:bg-[#d3cabb] disabled:text-char/40";
  return (
    <>
      <div ref={track} onScroll={follow} className="snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain pt-3 lg:overflow-visible lg:pt-0 [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
      {count > 1 && (
        <div role="group" aria-label={`Move through the ${what}`} className="absolute top-full left-1/2 mt-5 flex -translate-x-1/2 items-center gap-3 rounded-full border-[3px] border-char bg-linear-to-br from-[#efe8db] to-[#cbc2b3] p-1.5 lg:hidden">
          <button type="button" aria-label="Previous" disabled={at === 0} onClick={() => go(at - 1)} className={key}>
            <ArrowLeft className="size-5" strokeWidth={2.6} />
          </button>
          <span className="min-w-17 rounded-lg bg-char px-3 py-1.5 text-center font-groovy text-lg leading-none text-[#ffc65c] tabular-nums">
            {at + 1} / {count}
          </span>
          <button type="button" aria-label="Next" disabled={at === count - 1} onClick={() => go(at + 1)} className={key}>
            <ArrowRight className="size-5" strokeWidth={2.6} />
          </button>
        </div>
      )}
    </>
  );
}
