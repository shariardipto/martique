"use client";

import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SearchList, useSearchBox } from "./search-box";

const typingIn = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/** The small search in the menu of computers. It grows while somebody uses it, and answers below it. The / key goes there. */
export function QuickSearch({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { field, list, submit } = useSearchBox({
    on: open,
    onLeave: () => {
      setOpen(false);
      input.current?.blur();
    },
  });

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || typingIn(event.target) || !input.current?.offsetParent) return;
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
      <label className={cn("flex h-10 cursor-text items-center gap-2 rounded-full bg-[#fffaf0] pr-2 pl-3.5 transition-[width,box-shadow] duration-300 ease-out hover:shadow-[0_0_0_3px_var(--pop)]", open ? "w-50 shadow-[0_0_0_3px_var(--pop)] xl:w-80" : "w-40 xl:w-56")}>
        <Search className="size-4 shrink-0" aria-hidden />
        <input ref={input} {...field} placeholder="Search" className="min-w-0 flex-1 bg-transparent py-2 text-[0.95rem] outline-none placeholder:text-dim" />
        <kbd aria-hidden className={cn("grid size-6 place-items-center rounded-md bg-char/8 font-sans text-xs font-medium text-dim transition-opacity max-xl:hidden", open && "opacity-0")}>
          /
        </kbd>
      </label>
      {open && (
        <div className="sticker absolute top-[calc(100%+0.8rem)] right-0 w-[25rem] rounded-[1.3rem] bg-[#fffaf0] p-2 motion-safe:animate-[drop-in_200ms_ease-out]">
          <SearchList {...list} />
        </div>
      )}
    </form>
  );
}
