"use client";

import { useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import { animate } from "motion/mini";
import dynamic from "next/dynamic";
import { useDeferredValue, useEffect, useEffectEvent, useLayoutEffect, useRef, type RefObject } from "react";
import { Glass } from "@/components/art/glass";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { answersTo, useSearchBox } from "./use-search-box";

export const loadSheet = () => import("./search-sheet");
const SearchSheet = dynamic(loadSheet, { loading: () => <div className="h-72" /> });

/** Fetches what the search shows first, while somebody is still on the way to its button. */
export function useWarmSearch() {
  const client = useQueryClient();
  return () => {
    void loadSheet();
    void client.prefetchQuery(answersTo(""));
  };
}

/** What follows once the glass has gone past. */
const follows = "motion-safe:opacity-0 motion-safe:finds:opacity-100 motion-safe:finds:transition-opacity motion-safe:finds:delay-120 motion-safe:finds:duration-200";

interface SearchBarProps {
  open: boolean;
  /** The magnifying glass on the button. From there it slides into the field. */
  from: RefObject<HTMLElement | null>;
  /** `back`: the focus goes back to the button. */
  onClose: (back?: boolean) => void;
  /** Where the pill lies on the menu. */
  className?: string;
}

/** The search of the menu. The whole pill becomes the field, and the answers lie on a sheet under it. The page behind waits under a veil. */
export function SearchBar({ open, from, onClose, className }: SearchBarProps) {
  const box = useRef<HTMLFormElement>(null);
  const glass = useRef<HTMLSpanElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const { text, clear, leave, field, answers, submit } = useSearchBox({ on: open, onLeave: onClose });
  // The sheet with all its pictures comes a moment later, so that the field is there at once on a slow phone too.
  const ready = useDeferredValue(open);

  useLayoutEffect(() => {
    if (!open) return;
    input.current!.focus({ preventScroll: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !from.current) return;
    const start = from.current.getBoundingClientRect();
    const end = glass.current!.getBoundingClientRect();
    animate(glass.current!, { transform: [`translate(${start.left - end.left}px, ${start.top - end.top}px) scale(${start.width / end.width})`, "none"] }, { duration: 0.5, ease: [0.3, 0.9, 0.3, 1] });
  }, [open, from]);

  const besides = useEffectEvent((event: MouseEvent) => (event.target as Element).closest("[data-veil]") && leave());
  // The page behind keeps still. Only a sheet that is higher than the window scrolls. A click on the page closes the search.
  useEffect(() => {
    if (!open) return;
    const still = (event: Event) => {
      event.stopPropagation();
      const sheet = box.current!.querySelector("[data-sheet]");
      if (!(sheet?.contains(event.target as Node) && sheet.scrollHeight > sheet.clientHeight)) event.preventDefault();
    };
    const how = { passive: false, capture: true };
    document.addEventListener("wheel", still, how);
    document.addEventListener("touchmove", still, how);
    const click = (event: MouseEvent) => besides(event);
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("wheel", still, how);
      document.removeEventListener("touchmove", still, how);
    };
  }, [open]);

  return (
    <form
      ref={box}
      role="search"
      aria-label="Search"
      inert={!open}
      className={cn("day text-ink opacity-0 transition-opacity duration-110 finds:pointer-events-auto finds:opacity-100", className)}
      onSubmit={submit}
      onBlur={(event) => event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && leave()}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        clear();
        onClose(true);
      }}
    >
      <label className="flex h-full cursor-text items-center gap-3 pr-2 pl-3.5 lg:gap-4 lg:pr-2.25 lg:pl-5">
        <span ref={glass} className="block size-7.5 shrink-0 will-change-transform lg:size-8.5">
          <Glass className="size-full" />
        </span>
        <input
          ref={input}
          {...field}
          placeholder="Product, software or anything"
          className={cn(follows, "min-w-0 flex-1 bg-transparent py-2 font-medium outline-none placeholder:text-dim max-sm:placeholder:text-[clamp(0.7rem,calc(6.6vw-0.6rem),1rem)] lg:text-[1.15rem] [&::-webkit-search-cancel-button]:hidden")}
        />
        <span className={cn(follows, "flex shrink-0 gap-3 lg:gap-4")}>
          <button
            type="button"
            aria-label={text ? "Clear the search" : "Close the search"}
            onClick={() => (text ? (clear(), input.current!.focus()) : onClose(true))}
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/8"
          >
            <X className="size-5.5" strokeWidth={2.4} aria-hidden />
          </button>
          {/* This one always searches for the text, also while the keys have chosen an answer. */}
          <Button type="submit" onPointerDown={() => answers.onPoint(-1)} className="not-hover:not-active:shadow-none max-sm:hidden">
            Search
          </Button>
        </span>
      </label>
      {open && ready && (
        <div
          data-sheet
          className="sticker absolute inset-x-0 top-[calc(100%+0.9rem)] max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-[1.6rem] bg-[#fffaf0] p-2 motion-safe:animate-[drop-in_260ms_90ms_cubic-bezier(0.2,0.8,0.3,1)_both] lg:p-2.5"
        >
          <SearchSheet {...answers} />
        </div>
      )}
    </form>
  );
}
