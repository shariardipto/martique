"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Lens } from "@/components/shared/lens";
import { cn } from "@/lib/utils";
import { SearchList, useSearchBox } from "./search-box";

const typingIn = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/** The small search in the menu of computers, a sticker like the buttons beside it. It answers below it. While somebody uses it, it grows, on the floating menu only if it `grows` there too. The / key goes there. */
export function QuickSearch({ grows, className }: { grows: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { text, field, list, submit, showAll } = useSearchBox({
    on: open,
    onLeave: () => {
      setOpen(false);
      input.current?.blur();
    },
  });

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || typingIn(event.target)) return;
      // Not on phones, and on the home page only while the menu floats.
      if (!input.current?.offsetParent || getComputedStyle(input.current).visibility === "hidden") return;
      event.preventDefault();
      input.current.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <form
      role="search"
      aria-label="Quick search"
      className={cn("day relative", className)}
      onSubmit={submit}
      onFocus={() => setOpen(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        input.current?.blur();
      }}
    >
      <label
        className={cn(
          "group/find flex h-11 cursor-text items-center gap-2.5 rounded-full border-[2.5px] border-(--edge) bg-[#fffaf0] pr-1.5 pl-1 transition-[width,translate,box-shadow] duration-300 ease-out",
          open
            ? cn("w-46 shadow-[0_0_0_3px_var(--pop)] xl:w-80", !grows && "xl:floats:w-56")
            : "w-46 shadow-(--rest) hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-(--rise) xl:w-56",
        )}
      >
        <Lens on={open} />
        <input ref={input} {...field} placeholder="Search products" className="min-w-0 flex-1 bg-transparent py-2 text-[0.95rem] font-medium outline-none placeholder:text-dim" />
        {text.trim() ? (
          <button type="button" aria-label="Show all results" onClick={showAll} className="grid size-7.5 shrink-0 place-items-center rounded-full bg-char text-[#fffaf0] transition-colors hover:bg-pop hover:text-char max-xl:hidden">
            <ArrowRight className="size-4" strokeWidth={2.8} aria-hidden />
          </button>
        ) : (
          <kbd aria-hidden title="Press / to search" className={cn("mr-1 grid size-6 shrink-0 place-items-center rounded-[0.45rem] border-2 border-b-[3px] border-char/25 font-sans text-xs leading-none font-semibold text-dim transition-opacity max-xl:hidden", open && "opacity-0")}>
            /
          </kbd>
        )}
      </label>
      {open && (
        <div className="sticker absolute top-[calc(100%+var(--drop))] right-0 w-[25rem] rounded-[1.3rem] bg-[#fffaf0] p-2 motion-safe:animate-[drop-in_200ms_ease-out]">
          <SearchList {...list} />
        </div>
      )}
    </form>
  );
}
