"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { CREAM, INK } from "./kit";

/** From front to back. They follow the colour of the page: yellow, orange, pink and violet for the shop's own. */
export const layers = [
  "oklch(0.82 0.15 calc(var(--h) + 34))",
  "oklch(0.7 0.19 calc(var(--h) - 8))",
  "oklch(0.64 0.18 calc(var(--h) - 40))",
  "oklch(0.5 0.14 calc(var(--h) - 122))",
];

const letters = { fontFamily: "var(--font-caprasimo)", textAnchor: "middle", stroke: INK, paintOrder: "stroke", strokeLinejoin: "round" } as const;

interface LayeredTitleProps {
  /** The big word. */
  top: string;
  /** The line below it, on a curve. */
  bottom: string;
  /** Font sizes, in a picture that is 1000 wide. */
  size: [top: number, bottom: number];
  /** Extra room between the two, in the same units. */
  gap?: number;
  as?: "h1" | "h2";
  className?: string;
}

/** A word with a rainbow behind it. The rainbow leans towards the pointer. */
export function LayeredTitle({ top, bottom, size, gap = 0, as: Heading = "h1", className }: LayeredTitleProps) {
  const box = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const copies = [...(box.current?.querySelectorAll<SVGGElement>("[data-layer]") ?? [])];
    const rest = { x: 0.4, y: 0.8 };
    let [x, y, frame] = [rest.x, rest.y, 0];
    let to = rest;
    const draw = () => {
      copies.forEach((copy, i) => {
        // The first one drawn lies deepest.
        const depth = copies.length - i;
        copy.style.transform = `translate(${x * 11 * depth}px, ${y * 12 * depth}px) rotate(${x * 0.7 * depth}deg) scale(${1 - 0.012 * depth})`;
      });
    };
    const step = () => {
      x += (to.x - x) * 0.09;
      y += (to.y - y) * 0.09;
      draw();
      frame = Math.abs(to.x - x) + Math.abs(to.y - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const move = (event: PointerEvent) => {
      const place = box.current?.getBoundingClientRect();
      if (event.pointerType !== "mouse" || !place || place.bottom < 0 || place.top > innerHeight) return;
      const lean = (value: number) => Math.max(-1, Math.min(1, value));
      to = { x: lean((event.clientX - place.left - place.width / 2) / (innerWidth / 2)), y: lean((event.clientY - place.top - place.height / 2) / (innerHeight / 2)) };
      frame ||= requestAnimationFrame(step);
    };
    draw();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  const line = size[0] * 0.92;
  const ends = line + gap + size[1] * 1.74;
  const curve = `M-60 ${ends}Q500 ${ends - size[1] * 0.9} 1060 ${ends}`;
  const id = `curve-${top.replace(/\W/g, "")}`;
  return (
    <Heading ref={box} className={cn("leading-none", className)}>
      <span className="sr-only">
        {top} {bottom}
      </span>
      <svg viewBox={`0 0 1000 ${Math.round(ends)}`} aria-hidden className="block w-full overflow-visible" {...letters}>
        {layers.map((color, i) => (
          <g key={color} data-layer style={{ transformOrigin: `500px ${line * 0.62}px`, transform: `translate(${5 * (i + 1)}px, ${9 * (i + 1)}px)` }}>
            <text x={500} y={line} fontSize={size[0]} strokeWidth={6} style={{ fill: color, transition: "fill 600ms" }}>
              {top}
            </text>
          </g>
        )).reverse()}
        <text x={500} y={line} fontSize={size[0]} fill={CREAM} strokeWidth={9}>
          {top}
        </text>
        <path id={id} d={curve} fill="none" stroke="none" />
        <text fontSize={size[1]} fill={CREAM} strokeWidth={9}>
          <textPath href={`#${id}`} startOffset="50%">
            {bottom}
          </textPath>
        </text>
      </svg>
    </Heading>
  );
}
