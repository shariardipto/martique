"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Leans a picture towards the pointer, like a box you're about to pick up. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const lean = (x: number, y: number) => {
    box.current?.style.setProperty("--tilt-x", `${y}deg`);
    box.current?.style.setProperty("--tilt-y", `${x}deg`);
  };
  return (
    <div
      ref={box}
      className={cn("[perspective:900px]", className)}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
        lean(((event.clientX - left) / width - 0.5) * 12, ((event.clientY - top) / height - 0.5) * -10);
      }}
      onPointerLeave={() => lean(0, 0)}
    >
      <div className="relative size-full transition-transform duration-200 ease-out [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]">
        {children}
      </div>
    </div>
  );
}
