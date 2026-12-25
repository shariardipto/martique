"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, CREAM, Face, Glove, INK, Limb, Shoe, type ArtProps } from "./kit";

/** The pencil flies uphill at this angle. */
const TILT = -24;
const BOX = "-85 60 520 370";

/** One picture of the pile. `pin` is the point it moves around. */
const Layer = ({ pin, className, children }: { pin?: string; className?: string; children: ReactNode }) => (
  <Art box={BOX} className={cn("absolute inset-0 size-full", className)} style={{ transformOrigin: pin }}>
    <g transform={`translate(236 214) rotate(${TILT})`}>{children}</g>
  </Art>
);

/** Smoke on its way back: small at the flame, big in the middle, then gone. The first numbers are for people who like it calm: there it stands still. */
const smoke = [
  [27, 13, 0.62],
  [-22, 50, 0.95],
  [-90, 77, 1.35],
];

/**
 * A floppy disk rides a pencil. Everything that moves is a picture of its own (smoke, flame, cape, arm),
 * so the browser only shifts pictures and never has to draw them again.
 */
const PencilRider = () => (
  <span aria-hidden className="pointer-events-none relative block aspect-[520/370]">
    {smoke.map(([x, y, size], i) => (
      <svg
        key={size}
        viewBox="-42 -36 82 60"
        fill="none"
        stroke={INK}
        strokeWidth={3}
        className="absolute top-[62.7%] left-[16.2%] w-[15.8%] overflow-visible motion-safe:animate-[trail_2.7s_linear_infinite]"
        style={{ transform: `translate(${x}%, ${y}%) scale(${size})`, animationDelay: `${i * -0.9}s` }}
      >
        <path d="M-24 14q-14 0-14-12t13-12q0-13 13-14 5-9 17-8 13 1 15 13 13-1 15 10 1 12-10 13 0 11-13 11-6 7-16 5-12 1-15-6z" fill="url(#cream)" />
        <path d="M-20 4q1-7 9-7M4 8q8 1 11-5" strokeOpacity={0.28} strokeLinecap="round" />
      </svg>
    ))}
    <svg
      viewBox="-243 -30 95 60"
      stroke="none"
      className="absolute top-[49.8%] left-[17.5%] w-[18.3%] origin-right overflow-visible transition-[scale] duration-300 group-hover/rider:[scale:1.4_1.12] group-data-fast/rider:[scale:1.8_1.2] motion-safe:animate-[burn_360ms_ease-in-out_infinite]"
      style={{ rotate: `${TILT}deg` }}
    >
      <path d="M-148-22c-24-12-46-8-58 6 6-1 11 0 15 3-18 3-34 11-52 27 18 0 32-3 44-1-2 4-6 7-12 9 26 12 48 8 63-4z" fill="url(#orange)" />
      <path d="M-148-14c-18-7-32-4-40 4 4 0 7 1 10 3-10 2-20 6-30 14 12 0 20-1 28 1-1 2-3 4-6 6 14 5 28 2 38-5z" fill="url(#yellow)" />
      <path d="M-150-6c-10-3-18 0-24 6 8 6 16 8 24 6z" fill={CREAM} />
    </svg>
    <Layer pin="46% 26.6%" className="motion-safe:animate-[flutter_900ms_ease-in-out_infinite_alternate]">
      <path d="M-46-104q-34-18-62-4-24 11-46 0 12 18 6 40 26 14 50 0 24-12 52-4z" fill="url(#yellow)" />
      <path d="M-64-86q-22-8-42 2" strokeWidth={2.6} />
    </Layer>
    <Layer pin="43.1% 20.1%" className="motion-safe:animate-[wave_1.5s_ease-in-out_infinite]">
      <Limb d="M-50-110q-28-4-24-42" />
      <Glove x={-74} y={-166} turn={-8} flip />
    </Layer>
    <Layer>
      {/* The leg and the fin on the other side */}
      <g transform="translate(16 40) rotate(2)">
        <Shoe x={0} y={0} flip color="url(#violet)" />
      </g>
      <path d="M-74-26q-14-34-52-48-10-3-12 6-3 22 8 42z" fill="url(#violet)" />
      {/* The pencil: rubber, wood, tip, three sides, metal */}
      <path d="M-120-31h-14q-22 4-22 31t22 31h14z" fill="url(#pink)" />
      <path d="M-146-12q2-9 10-10" stroke="#fff" strokeOpacity={0.75} strokeWidth={4} />
      <path d="M66-31L140-8q13 8 0 16L66 31z" fill="url(#cream)" />
      <path d="M112-17l28 9q13 8 0 16l-28 9q-7-17 0-34z" fill="url(#orange)" />
      <path d="M-92-31H70q17 10 0 20.600 17 10.400 0 20.800 17 10 0 20.600H-92z" fill="#ffc65c" />
      <path d="M-92-31H70q9 5 9 10.300 0 5-9 10.300H-92z" fill="#ffe09c" />
      <path d="M-92 10.400H70q9 5 9 10.300 0 5-9 10.300H-92z" fill="#f5a63c" />
      <path d="M-122-31h32v62h-32z" fill="url(#steel)" />
      <path d="M-112-31v62M-101-31v62" strokeWidth={2.4} />
      {/* The strap to hold on to, and the fins on this side */}
      <path d="M42-33h13v66H42z" fill="url(#violet)" />
      <path d="M-72 27q-14 36-54 50-10 3-12-6-3-22 10-44z" fill="url(#violet)" />
      <path d="M-140-6h50q9 0 14 6-5 6-14 6h-50q-7-6 0-12z" fill="url(#violet)" />
      <Limb d="M-6-44q-34 40-14 68" />
      <g transform="translate(-17 36) rotate(4)">
        <Shoe x={0} y={0} flip color="url(#violet)" />
      </g>
      <Limb d="M30-82q40-4 24 40" />
      {/* The disk */}
      <g transform="translate(-10 -27) rotate(9) scale(.8) translate(-104 -172)">
        <path d="M36 40q0-12 12-12h100l24 24v108q0 12-12 12H48q-12 0-12-12z" fill="url(#pink)" />
        <path d="M48 44v90" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} />
        <path d="M66 28h68v38q0 6-6 6H72q-6 0-6-6z" fill="url(#steel)" />
        <rect x={108} y={36} width={15} height={26} rx={3} fill={INK} />
        <path d="M54 172V100q0-8 8-8h84q8 0 8 8v72z" fill="url(#cream)" />
        <Face x={104} y={122} size={0.94} mouth="open" look={[4, -1]} />
      </g>
      <Glove x={50} y={-33} turn={100} />
    </Layer>
  </span>
);

const HEIGHT = Math.tan((-TILT * Math.PI) / 180);
/** Along the way the pencil points, so many hundredths of the window. */
const along = (vw: number, more = "") => `translate(${vw}vw, ${(-vw * HEIGHT).toFixed(2)}vw) ${more}`;

/** Flies in when the page opens. Press it, and it takes a run-up, shoots across the sky and comes back from the other side. */
export function Rider({ className, style }: ArtProps) {
  const seat = useRef<HTMLSpanElement>(null);
  const start = () => {
    const rider = seat.current!;
    if (rider.dataset.fast || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    rider.dataset.fast = "true";
    const moving = rider.getAnimations({ subtree: true });
    for (const one of moving) one.updatePlaybackRate(2.4);
    const flight = rider.animate(
      [
        { transform: "none", easing: "ease-out" },
        { transform: along(-1.4, "scale(0.96)"), offset: 0.13, easing: "cubic-bezier(0.6, 0, 0.9, 0.5)" },
        { transform: along(112), offset: 0.5, easing: "step-end" },
        { transform: along(-46), offset: 0.52, easing: "cubic-bezier(0.15, 0.7, 0.3, 1)" },
        { transform: along(0.9), offset: 0.88, easing: "ease-in-out" },
        { transform: "none" },
      ],
      2700,
    );
    flight.onfinish = () => {
      delete rider.dataset.fast;
      for (const one of moving) one.updatePlaybackRate(1);
    };
  };
  return (
    <button
      type="button"
      onClick={start}
      aria-label="Send the pencil rider for a round"
      className={cn("block cursor-pointer rounded-[2rem] motion-safe:animate-[arrive_1.5s_cubic-bezier(0.15,0.7,0.3,1)_backwards]", className)}
      style={{ ...style, "--from": along(-46) } as CSSProperties}
    >
      <span ref={seat} className="group/rider block">
        <span className="block motion-safe:animate-[glide_5s_ease-in-out_infinite]">
          <PencilRider />
        </span>
      </span>
    </button>
  );
}
