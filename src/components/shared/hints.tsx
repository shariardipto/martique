"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * The small labels above buttons that are only a picture: put `data-hint="Share"` on the button. The site has one label that goes to whatever you
 * point at, instead of a label with its own scripts for every button. Screen readers read the button's own name.
 */
export function Hints() {
  const [at, setAt] = useState<{ words: string; box: DOMRect }>();
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let wait: ReturnType<typeof setTimeout> | undefined;
    let on: HTMLElement | null = null;
    const go = (next: HTMLElement | null, after = 200) => {
      if (next === on) return;
      on = next;
      clearTimeout(wait);
      setAt(undefined);
      if (next) wait = setTimeout(() => next.isConnected && setAt({ words: next.dataset.hint!, box: next.getBoundingClientRect() }), after);
    };
    const hinted = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>("[data-hint]") : null);
    const point = (event: PointerEvent) => event.pointerType !== "touch" && go(hinted(event.target));
    const focus = (event: FocusEvent) => go(event.target instanceof Element && event.target.matches(":focus-visible") ? hinted(event.target) : null, 0);
    const hide = () => {
      clearTimeout(wait);
      setAt(undefined);
    };
    const key = (event: KeyboardEvent) => event.key === "Escape" && hide();
    addEventListener("pointerover", point);
    addEventListener("focusin", focus);
    addEventListener("pointerdown", hide);
    addEventListener("keydown", key);
    addEventListener("scroll", hide, { capture: true, passive: true });
    return () => {
      hide();
      removeEventListener("pointerover", point);
      removeEventListener("focusin", focus);
      removeEventListener("pointerdown", hide);
      removeEventListener("keydown", key);
      removeEventListener("scroll", hide, { capture: true });
    };
  }, []);

  // Above the button, or under it if there is no room. Never over the edge of the window.
  useLayoutEffect(() => {
    if (!at) return;
    const { style, offsetWidth: wide, offsetHeight: high, dataset } = label.current!;
    const { left, top, bottom, width } = at.box;
    const middle = left + width / 2;
    const x = Math.max(4, Math.min(document.documentElement.clientWidth - wide - 4, middle - wide / 2));
    const under = top - high - 5 < 0;
    dataset.side = under ? "bottom" : "top";
    style.translate = `${x}px ${under ? bottom + 5 : top - high - 5}px`;
    style.setProperty("--tip", `${middle - x}px`);
  }, [at]);

  if (!at) return null;
  return (
    <div
      ref={label}
      role="tooltip"
      className="pointer-events-none fixed top-0 left-0 z-50 w-fit max-w-xs animate-in rounded-md bg-ink px-3 py-1.5 text-xs text-paper fade-in-0 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2"
    >
      {at.words}
      <span aria-hidden className="absolute top-full left-(--tip) size-2.5 -translate-x-1/2 -translate-y-[calc(50%+2px)] rotate-45 rounded-[2px] bg-ink in-data-[side=bottom]:top-0 in-data-[side=bottom]:-translate-y-[calc(50%-2px)]" />
    </div>
  );
}
