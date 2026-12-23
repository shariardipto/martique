"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** How long an item keeps its turn. */
const TURN = 3200;

/**
 * A list whose items take turns. The ones marked with `data-turn` get the value "on" one after the other, and `on:` in a class name answers to it.
 * An item you point at, or reach with the keyboard, has its turn at once and keeps it. The items themselves stay on the server.
 */
export function Turns(props: ComponentProps<"ul">) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = list.current!;
    const items = [...root.querySelectorAll<HTMLElement>("[data-turn]")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let now = -1;
    let held = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const give = (next: number) => {
      if (next === now) return;
      if (now >= 0) items[now]!.dataset.turn = "";
      items[next]!.dataset.turn = "on";
      now = next;
    };
    const stop = () => clearInterval(timer);
    const go = () => {
      stop();
      if (!calm && !held) timer = setInterval(() => give((now + 1) % items.length), TURN);
    };
    const point = ({ target }: Event) => {
      const index = items.findIndex((item) => item.contains(target as Node));
      held = index >= 0;
      if (!held) return go();
      stop();
      give(index);
    };
    const leave = () => {
      held = false;
      go();
    };
    const seen = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? go() : stop()));
    seen.observe(root);
    root.addEventListener("pointerover", point);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("focusin", point);
    root.addEventListener("focusout", leave);
    return () => {
      stop();
      seen.disconnect();
      root.removeEventListener("pointerover", point);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("focusin", point);
      root.removeEventListener("focusout", leave);
    };
  }, []);

  return <ul ref={list} {...props} />;
}
