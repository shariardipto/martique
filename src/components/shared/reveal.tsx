"use client";

import { animate } from "motion/mini";
import { useEffect, useRef, type ReactNode } from "react";

/** Brings a section in once, as it enters the screen. The server sends it as it ends up, so nobody waits for a script to read it. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const part = box.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let waiting = false;
    // Everything above the window counts as seen, also when you jump over it.
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) {
          waiting = true;
          part.style.opacity = "0";
          return;
        }
        watch.disconnect();
        if (!waiting) return;
        part.style.opacity = "";
        animate(part, { opacity: [0, 1], transform: ["translateY(24px)", "none"] }, { duration: 0.38, delay, ease: [0.2, 0.7, 0.2, 1] });
      },
      { rootMargin: "999999px 0px -80px" },
    );
    watch.observe(part);
    return () => {
      watch.disconnect();
      part.style.opacity = "";
    };
  }, [delay]);
  return (
    <div ref={box} className={className}>
      {children}
    </div>
  );
}
