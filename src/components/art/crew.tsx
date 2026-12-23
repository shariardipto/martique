"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DUSK } from "./balloons";
import { Art, Claw, CREAM, drips, Glove, Grass, Hose, INK, Limb } from "./kit";
import { BitBody, FoldBody, GlowBulb, TubeHead } from "./people";
import { layers } from "./title";

/*
 * The end of every page: the four who run the shop, behind its name in the grass. Glow is the dot on the i.
 * The stage is 1440 wide and its bottom is the ground. Everything on it is a picture of its own that moves as a whole: see art/stands.tsx.
 */

const TALL = 330;
const SPRING = "ease-[cubic-bezier(0.3,1.5,0.5,1)]";

/** A place on the stage: left edge, height above the ground, and width. */
const at = (x: number, up: number, wide: number): CSSProperties => ({ left: `${x / 14.4}%`, bottom: `${(up / TALL) * 100}%`, width: `${wide / 14.4}%` });

/** Font size of the name, and how wide the font draws its letters at size 1000. The i has no dot, that is where Glow sits. */
const SIZE = 272;
const name: [letter: string, wide: number][] = [
  ["M", 884],
  ["a", 567],
  ["r", 535],
  ["t", 463],
  ["ı", 356],
  ["q", 648],
  ["u", 678],
  ["e", 530],
];
const letters = name.map(([letter, wide], i) => ({
  letter,
  wide: Math.round((wide * SIZE) / 1000),
  // The q stands on its tail.
  up: letter === "q" ? 50 : 0,
  x: 76 + name.slice(0, i).reduce((sum, [, before]) => sum + (before * SIZE) / 1000 + 3, 0),
}));

/** Comes up from behind the ground. `pin` is the point of the picture that stays in place when it is drawn bigger on phones. */
const Friend = ({ x, up, wide, wait, pin, children }: { x: number; up: number; wide: number; wait: number; pin: string; children: ReactNode }) => (
  <div
    className={cn("group pointer-events-auto absolute translate-y-[260%] scale-150 transition-transform duration-700 on:translate-y-0 on:delay-(--wait) lg:scale-100", SPRING)}
    style={{ ...at(x, up, wide), transformOrigin: pin, "--wait": `${wait}ms` } as CSSProperties}
  >
    <div className={cn("relative transition-transform duration-500 group-hover:-translate-y-[9%]", SPRING)}>{children}</div>
  </div>
);

/** A hand on top of a letter, in front of it. */
const Hand = ({ x, up, wait, children }: { x: number; up: number; wait: string; children: ReactNode }) => (
  <Art box="-30 -30 60 60" className={cn("absolute origin-bottom scale-0 transition-transform duration-300 on:scale-140 lg:on:scale-100", SPRING, wait)} style={at(x - 26, up - 26, 52)}>
    {children}
  </Art>
);

/** The name in the grass with the crew behind it. */
export function Crew({ className }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = stage.current!;
    const seen = new IntersectionObserver(([entry]) => (box.dataset.turn = entry!.isIntersecting ? "on" : ""), { threshold: 0.3 });
    seen.observe(box);
    // Pointing at a shelf in the footer gives the name the colour of that shelf, the short way round the colour wheel.
    const footer = box.closest("footer")!;
    const colour = ({ target }: Event) => {
      const hue = (target as Element).closest<HTMLElement>("[data-hue]")?.dataset.hue;
      if (!hue) return footer.style.removeProperty("--h");
      const page = Number(getComputedStyle(document.documentElement).getPropertyValue("--h"));
      footer.style.setProperty("--h", String(page + ((((Number(hue) - page) % 360) + 540) % 360) - 180));
    };
    const events = ["pointerover", "focusin", "pointerleave", "focusout"];
    const clear = () => footer.style.removeProperty("--h");
    events.forEach((type, i) => footer.addEventListener(type, i < 2 ? colour : clear));
    return () => {
      seen.disconnect();
      events.forEach((type, i) => footer.removeEventListener(type, i < 2 ? colour : clear));
    };
  }, []);

  return (
    <div ref={stage} data-turn="" aria-hidden className={cn("pointer-events-none relative mx-auto aspect-[1440/330] w-full max-w-[90rem] select-none", className)}>
      <Art box="0 0 1440 330" className="absolute inset-0 size-full">
        <g stroke={DUSK}>
          <path d="M-1000 340V190Q-760 90-470 176T60 196Q330 96 610 170T1130 160Q1390 84 1640 158T2440 120V340z" fill="#363234" />
          <path d="M-1000 340V260Q-620 170-250 250T420 262Q760 190 1060 250T1700 236T2440 210V340z" fill="#3b3739" />
        </g>
        {[-96, 1540].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 336V210" strokeWidth={19} />
            <path d="M0 336V210" strokeWidth={12} stroke="#e9b878" />
            <circle cy={176} r={62} fill={x < 0 ? "url(#pink)" : "url(#orange)"} />
            <path d="M-36 176a36 36 0 0 1 36-36 25 25 0 0 1 25 25 17 17 0 0 1-17 17" strokeWidth={5} />
          </g>
        ))}
      </Art>

      <Friend x={117} up={150} wide={189} wait={450} pin="50% 67%">
        <Art box="0 0 210 220" className="block w-full">
          <BitBody look={[3, 2]} />
        </Art>
      </Friend>
      <Friend x={390} up={146} wide={200} wait={600} pin="50% 75%">
        <Art box="0 40 200 150" className={cn("absolute inset-0 size-full on:animate-[wave_900ms_ease-in-out_1300ms_5]")} style={{ transformOrigin: "86% 59%" }}>
          <Limb d="M172 128q22-10 20-42" color="#ffb640" />
          <Glove x={192} y={74} />
        </Art>
        <Art box="0 40 200 150" className="relative block w-full">
          <FoldBody mouth="open" />
        </Art>
      </Friend>
      <Friend x={1131} up={140} wide={187} wait={750} pin="96% 74%">
        <Art box="100 10 220 200" className="absolute inset-0 size-full on:animate-[sway_1400ms_ease-in-out_1400ms_4]" style={{ transformOrigin: "90% 60%" }}>
          <Hose d="M300 134C350 150 372 120 360 76" />
          <Claw x={360} y={70} turn={-84} color="url(#orange)" />
        </Art>
        <Art box="100 10 220 200" className="relative block w-full">
          <TubeHead still mouth="open" look={[-2, 3]} />
        </Art>
      </Friend>
      {/* The light of Glow */}
      <Art box="-130 -130 260 260" className="absolute scale-50 opacity-0 transition-[scale,opacity] duration-700 on:scale-100 on:opacity-100 on:delay-1000" style={at(710, 104, 200)}>
        <circle r={126} fill="#ffc85c" fillOpacity={0.09} stroke="none" />
        <circle r={92} fill="#ffc85c" fillOpacity={0.13} stroke="none" />
      </Art>

      {letters.map(({ letter, wide, x, up }, i) => (
        <span
          key={letter}
          className={cn("group/letter pointer-events-auto absolute translate-y-[150%] transition-transform duration-700 on:translate-y-0 on:delay-(--wait)", SPRING)}
          style={{ ...at(x, up, wide), "--wait": `${i * 60}ms` } as CSSProperties}
        >
          <svg
            viewBox={`0 0 ${wide} 210`}
            className={cn("block w-full overflow-visible transition-transform duration-300", SPRING, i % 2 ? "group-hover/letter:-translate-y-[7%] group-hover/letter:-rotate-3" : "group-hover/letter:-translate-y-[7%] group-hover/letter:rotate-3")}
            fontSize={SIZE}
            stroke={INK}
            strokeLinejoin="round"
          >
            <g className="font-groovy" style={{ paintOrder: "stroke" }}>
              {layers.map((color, depth) => (
                <text key={color} x={(depth + 1) * 5} y={216 - (depth + 1) * 10} fill={color} strokeWidth={7}>
                  {letter}
                </text>
              )).reverse()}
              <text y={216} fill={CREAM} strokeWidth={10}>
                {letter}
              </text>
            </g>
          </svg>
        </span>
      ))}

      <Friend x={738} up={124} wide={136} wait={900} pin="50% 96%">
        <Art box="0 0 200 190" className="block w-full">
          <GlowBulb look={[1, 2]} />
        </Art>
      </Friend>
      <Hand x={254} up={184} wait="on:delay-900">
        <Glove x={0} y={6} turn={8} />
      </Hand>
      <Hand x={404} up={136} wait="on:delay-1000">
        <Glove x={0} y={6} turn={-8} flip />
      </Hand>
      <Hand x={1128} up={140} wait="on:delay-1100">
        <Claw x={0} y={-6} turn={90} color="url(#orange)" />
      </Hand>
    </div>
  );
}

const flowers: [x: number, tall: number, color: string][] = [
  [-330, 40, "yellow"],
  [-300, 26, "pink"],
  [36, 46, "pink"],
  [62, 28, "yellow"],
  [313, 28, "violet"],
  [622, 24, "orange"],
  [1036, 30, "yellow"],
  [1388, 44, "orange"],
  [1414, 27, "pink"],
  [1720, 42, "violet"],
  [1748, 26, "yellow"],
];

const hanging: [number, number][] = [
  [44, 22],
  [56, 46],
  [50, 28],
  [66, 54],
  [48, 30],
  [70, 48],
  [46, 24],
  [62, 52],
  [52, 28],
  [58, 42],
  [44, 22],
];

/** Grass along the top of the dark ground. It reaches past the window on every screen. */
export const Lawn = ({ className }: { className?: string }) => (
  <Art box="0 0 1440 100" className={className}>
    <linearGradient id="lawn" gradientUnits="userSpaceOnUse" x1="0" y1="-16" x2="0" y2="84">
      <stop stopColor="#cbdc5d" />
      <stop offset="1" stopColor="#8aa833" />
    </linearGradient>
    {[-420, -180, 120, 470, 700, 906, 1180, 1330, 1600, 1860].map((x) => (
      <Grass key={x} x={x} y={-6} color="#a9c149" />
    ))}
    {flowers.map(([x, tall, color]) => (
      <g key={x} transform={`translate(${x} ${-6 - tall})`} className={x > 100 && x < 1300 ? "max-lg:hidden" : undefined}>
        <Limb d={`M0 ${tall + 8}V0`} color="#a3bb42" width={4} />
        {[0, 60, 120, 180, 240, 300].map((turn) => (
          <ellipse key={turn} cy={-9} rx={6.5} ry={8} fill={`url(#${color})`} strokeWidth={2.5} transform={`rotate(${turn})`} />
        ))}
        <circle r={6} fill={CREAM} strokeWidth={2.5} />
      </g>
    ))}
    <path d={`M-1068 28V-4Q-890-18-700-9T-340-8T20-9T380-9T740-9T1100-9T1460-9T1820-9T2180-9T2508-8V28${drips(Array(6).fill(hanging).flat())}z`} fill="url(#lawn)" />
  </Art>
);
