"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Gets `data-turn="on"` the first time it is well in view. What is inside answers to it with `on:` in a class name, and can stay on the server. */
export function Seen(props: ComponentProps<"div">) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = box.current!;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.dataset.turn = "on";
        watch.disconnect();
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    watch.observe(element);
    return () => watch.disconnect();
  }, []);
  return <div ref={box} data-turn="" {...props} />;
}
