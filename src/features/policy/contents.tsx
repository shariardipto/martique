"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useHashJump } from "@/lib/use-hash-jump";
import { cn } from "@/lib/utils";

const Number = ({ children, on }: { children: number; on: boolean }) => (
  <span aria-hidden className={cn("grid size-8 shrink-0 place-items-center rounded-full border-[2.5px] border-outline font-groovy text-base leading-none transition-colors", on ? "bg-pop" : "bg-[#fffaf0]")}>
    {children}
  </span>
);

/** The parts of a long text, and which one is being read. It stays in view: beside the text on computers, and as one line that opens on phones. */
export function Contents({ parts }: { parts: { id: string; title: string }[] }) {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null);
  useHashJump();

  useEffect(() => {
    const texts = parts.map(({ id }) => document.getElementById(id)!);
    // A line a bit under the top of the screen. The last part that starts above it is the one being read.
    const watch = new IntersectionObserver(
      () => setAt(Math.max(0, texts.findLastIndex((text) => text.getBoundingClientRect().top <= window.innerHeight * 0.27))),
      { rootMargin: "-26% 0px -73% 0px" },
    );
    for (const text of texts) watch.observe(text);
    return () => watch.disconnect();
  }, [parts]);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !box.current!.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <nav ref={box} aria-label="Parts of this page" className="sticky top-20 z-30 rounded-2xl border-[2.5px] border-outline bg-surface max-lg:mt-6 max-lg:before:absolute max-lg:before:inset-x-[-2.5px] max-lg:before:-top-[14.5px] max-lg:before:h-3 max-lg:before:bg-paper lg:top-28 lg:self-start lg:border-3 lg:p-3 lg:shadow-[-5px_5px_0_var(--outline)]">
      <button type="button" aria-expanded={open} aria-controls="parts" onClick={() => setOpen(!open)} className="flex w-full items-center gap-3 rounded-2xl py-2 pr-3.5 pl-2.5 text-left font-bold lg:hidden">
        <Number on>{at + 1}</Number>
        <span className="min-w-0 flex-1 truncate">{parts[at]!.title}</span>
        <span className="text-sm font-medium text-dim">
          {at + 1} of {parts.length}
        </span>
        <ChevronDown aria-hidden className={cn("size-5 stroke-3 transition-transform", open && "rotate-180")} />
      </button>
      <ol
        id="parts"
        className={cn(
          "max-lg:absolute max-lg:inset-x-[-2.5px] max-lg:top-full max-lg:mt-2 max-lg:max-h-[calc(100svh-11rem)] max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:rounded-2xl max-lg:border-[2.5px] max-lg:border-outline max-lg:bg-surface max-lg:p-2 max-lg:shadow-[-5px_5px_0_var(--outline)]",
          !open && "max-lg:hidden",
        )}
      >
        {parts.map(({ id, title }, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={i === at ? "location" : undefined}
              onClick={() => setOpen(false)}
              className={cn("flex min-h-11 items-center gap-3 rounded-xl px-2 py-1.5 leading-tight font-semibold transition-colors hover:bg-soft", i === at && "bg-soft font-bold")}
            >
              <Number on={i === at}>{i + 1}</Number>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
