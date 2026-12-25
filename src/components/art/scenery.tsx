"use client";

import { cn } from "@/lib/utils";
import { Art, Face, Hose, INK, own, SAND, Star, Steam, type ArtProps } from "./kit";

/** Three clouds in one, with a flat floor. */
export const Cloud = ({ tone = "pink", ...props }: ArtProps & { tone?: "pink" | "orange" }) => (
  <Art box="0 0 420 180" {...props}>
    <path d="M4 172q18-26 62-22 0-34 40-34 2-40 44-40 14-56 66-56t66 54q44-2 46 42 42-2 42 32 34-4 46 24z" fill={`url(#${tone})`} />
    <path d="M78 172q0-24 34-22 4-30 38-28 14-38 62-38t62 38q34-2 38 26 34 0 34 24z" fill="url(#cream)" />
    <path d="M136 172q2-16 26-14 10-32 48-32t48 32q24-2 26 14z" fill={`url(#${tone === "pink" ? "violet" : "yellow"})`} />
  </Art>
);

/** Where one scene flows into the next. `under` is the colour below. The shape is a wave, or a drop that folds over. */
export function Edge({ under, shape = "hill", flip, className }: { under: string; shape?: "hill" | "drop"; flip?: boolean; className?: string }) {
  const d =
    shape === "hill"
      ? "M-10 92C180 104 330 74 520 42S900 8 1090 52s280 34 360 22V215H-10z"
      : "M-10 40C300 20 700 -8 836 26c96 24 8 62-22 82-46 32 40 60 190 62 210 4 320-14 446-8v42H-10z";
  return (
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden className={cn("pointer-events-none relative block h-24 w-full sm:h-32 lg:h-[13.8vw]", flip && "-scale-x-100", className)}>
      <path d={d} fill={under} stroke={INK} strokeWidth={3} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Stars along both sides of a night section, away from its text. */
export const SideStars = () =>
  (
    [
      [1.2, 9, 1],
      [98, 16, 0.8],
      [1.8, 34, 0.7],
      [98.2, 47, 1.1],
      [1, 63, 0.8],
      [97.8, 71, 0.7],
      [1.8, 88, 1],
      [98, 93, 0.8],
    ] as const
  ).map(([x, y, size], i) => (
    <svg key={y} viewBox="-15 -15 30 30" aria-hidden className="pointer-events-none absolute w-4 lg:w-5 xl:w-7" style={{ left: `${x}%`, top: `${y}%`, translate: "-50%", scale: size, animation: `twinkle 4.5s ${-i * 0.5}s ease-in-out infinite` }}>
      <Star x={0} y={0} r={14} color={[SAND, "#8f8bc8", "#ff8455"][i % 3]!} still />
    </svg>
  ));

const sky = [
  [92, 120, 14, SAND],
  [240, 380, 9, "#8f8bc8"],
  [60, 560, 11, "#ff8455"],
  [330, 90, 7, SAND],
  [496, 700, 12, SAND],
  [640, 34, 8, "#8f8bc8"],
  [760, 720, 9, "#ff8455"],
  [1026, 52, 11, SAND],
  [1010, 560, 8, SAND],
  [1152, 316, 10, "#8f8bc8"],
  [1230, 96, 9, "#ff8455"],
  [1350, 420, 14, SAND],
  [1338, 610, 9, "#8f8bc8"],
] as const;
const dust = "M170 250h.1M500 220h.1M700 430h.1M1296 566h.1M1070 200h.1M1160 600h.1M1400 210h.1M360 520h.1M30 330h.1M560 760h.1";

/** Stars spread over a night section. One group stands still and two glimmer in turn, ten small steps a second: a layer this big is heavy to redraw all the time. `clear`: none in the middle, where the words are. */
export const Stars = ({ clear, className }: { clear?: boolean; className?: string }) => (
  <div
    aria-hidden
    className={cn(
      "pointer-events-none absolute inset-0",
      clear && "mask-[linear-gradient(90deg,#000_calc(50%-25rem),transparent_calc(50%-22rem)_calc(50%+22rem),#000_calc(50%+25rem))]",
      className,
    )}
  >
    {[0, 1, 2].map((group) => (
      <Art key={group} box="0 0 1440 800" fit="xMidYMin slice" className="absolute inset-0 size-full" style={group ? { animation: `glimmer 5s ${group * -2.5}s steps(24) infinite` } : undefined}>
        {sky.map(([x, y, r, color], i) => i % 3 === group && <Star key={x} {...{ x, y, r, color }} still />)}
        {!group && <path d={dust} stroke={SAND} strokeWidth={6} opacity={0.55} />}
      </Art>
    ))}
  </div>
);

/** The machine that says yes: a card goes in, a tick comes out. */
export const PayMachine = (props: ArtProps) => (
  <Art box="0 0 470 330" {...props}>
    <Steam x={66} y={300} size={1.8} />
    <Steam x={330} y={306} size={2} />
    <Hose d="M150 150Q60 150 66 226" width={26} color="#6b7280" />
    <path d="M36 224h60l10 34H26z" fill="url(#slate)" />
    <path d="M160 238h44v42h-44zM286 238h44v42h-44z" fill="url(#slate)" />
    <path d="M152 258h60M278 258h60" strokeWidth={4} />
    <rect x={128} y={88} width={234} height={154} rx={26} fill="url(#yellow)" />
    <path d="M150 88v154M340 88v154" strokeWidth={2.400} />
    <rect x={168} y={108} width={74} height={14} rx={7} fill={INK} />
    <clipPath id="slot">
      <path d="M150-60h110V116H150z" />
    </clipPath>
    <g clipPath="url(#slot)">
      <g style={own("card 3.4s ease-in-out infinite")}>
      <path d="M176 34q0-8 8-8h42q8 0 8 8v80h-58z" fill="url(#violet)" />
      <path d="M176 52h58v14h-58z" fill={INK} />
      <rect x={184} y={78} width={18} height={14} rx={3} fill="url(#yellow)" />
      </g>
    </g>
    <Face x={246} y={164} size={1.05} mouth="open" look={[-3, -2]} />
    <path d="M352 118h26q20 0 20-20V84" strokeWidth={17} />
    <path d="M352 118h26q20 0 20-20V84" strokeWidth={11} stroke="#cbc2b3" />
    <g style={own("sway 3s ease-in-out infinite")}>
      <circle cx={398} cy={56} r={38} fill="url(#green)" />
      <path d="M380 57l13 14 24-29" strokeWidth={9} />
    </g>
  </Art>
);

/** The file comes down by parachute. */
/** A parcel on a parachute. `rope` is the colour of its strings: pale at night. */
export const Delivery = ({ rope = INK, ...props }: ArtProps & { rope?: string }) => (
  <Art box="0 0 320 360" {...props}>
    <g style={own("sway 5s ease-in-out infinite", "50% 0%")}>
      <path d="M40 128l88 116M118 134l30 108M202 134l-30 108M280 128l-88 116" stroke={rope} strokeWidth={2.600} />
      <path d="M22 130Q26 14 160 14t138 116q-20-20-46 0-24-22-50 4-22-22-42 0-20-22-42 0-26-26-50-4-26-20-46 0z" fill="url(#violet)" />
      <path d="M118 134Q112 50 160 14q48 36 42 120-22-22-42 0-20-22-42 0z" fill="url(#cream)" />
      <path d="M68 130Q80 44 160 14M252 130Q240 44 160 14" />
      <path d="M96 240h128v88q0 8-8 8H104q-8 0-8-8z" fill="url(#orange)" />
      <path d="M96 240h128l-12-16H108z" fill="url(#yellow)" />
      <path d="M146 224h28v36l-7-5-7 5-7-5-7 5z" fill="url(#cream)" />
      <path d="M160 272v32M147 292l13 13 13-13M140 320h40" strokeWidth={7} />
    </g>
  </Art>
);

/* ---------- Under water ---------- */

export const Submarine = (props: ArtProps) => (
  <Art box="0 0 330 220" {...props}>
    <path d="M176 62V22h34" strokeWidth={17} />
    <path d="M176 62V22h34" strokeWidth={11} stroke="#ffb35c" />
    <circle cx={210} cy={22} r={11} fill="#cfe3f5" />
    <path d="M34 128L8 92v72z" fill="url(#pink)" />
    <g style={own("flame .4s ease-in-out infinite", "50% 50%")}>
      <path d="M4 96q-10 32 0 64M4 96q12 32 0 64" fill="url(#steel)" />
    </g>
    <path d="M118 74q2-22 22-22h64q20 0 24 22z" fill="url(#orange)" />
    <path d="M170 68q138 0 138 62t-138 62q-138 0-138-62t138-62z" fill="url(#yellow)" />
    <path d="M96 78q-34 52 0 104M46 150q124 34 250-2" />
    <circle cx={232} cy={122} r={39} fill="url(#steel)" />
    <circle cx={232} cy={122} r={29} fill="#cfe3f5" />
    <path d="M208 146V118q0-4 4-4h8l4 5h16q4 0 4 4v22q-18 10-36 1z" fill="url(#orange)" strokeWidth={2.4} />
    <circle cx={220} cy={130} r={2.500} fill={INK} stroke="none" />
    <circle cx={233} cy={130} r={2.500} fill={INK} stroke="none" />
    <path d="M221 137q5 5 11 0" strokeWidth={2.4} />
    <path d="M212 104q6-8 16-8" stroke="#fff" strokeWidth={6} />
    <circle cx={148} cy={122} r={18} fill="url(#steel)" />
    <circle cx={148} cy={122} r={11} fill="#cfe3f5" />
    <path d="M286 92l34-12M290 166l30 14" strokeWidth={6} />
  </Art>
);

/** A fish with a cursor for a tail. */
export const Fish = ({ tone = "orange", ...props }: ArtProps & { tone?: string }) => (
  <Art box="0 0 150 90" {...props}>
    <path d="M44 46L6 12l6 34-6 34z" fill={`url(#${tone})`} />
    <path d="M34 46q26-36 66-34 34 4 46 34-12 30-46 34-40 2-66-34z" fill={`url(#${tone})`} />
    <path d="M96 13q-16 33 0 66M62 34q10 12 0 24M76 28q12 18 0 36" />
    <path d="M70 18q10-18 34-14l-6 9z" fill={`url(#${tone})`} />
    <circle cx={120} cy={38} r={9} fill="#fff" />
    <circle cx={122} cy={39} r={4.500} fill={INK} stroke="none" />
    <path d="M143 53q-8 5-16 1" />
  </Art>
);

export const Weed = ({ tone = "green", className }: ArtProps & { tone?: string }) => (
  <Art box="0 0 170 320" className={cn("origin-bottom animate-[sway_6s_ease-in-out_infinite]", className)}>
      <path d="M58 320q-46-60-14-120 24-44-8-90 54 32 40 92-14 58 14 118z" fill={`url(#${tone})`} />
      <path d="M100 320q-14-76 20-126 34-54 6-126-6-26-20-48 66 36 62 112-6 66-28 100-18 38-4 88z" fill={`url(#${tone})`} />
      <path d="M70 312q-30-50-8-104M116 312q-8-66 18-112 24-44 14-98" strokeWidth={2.4} />
  </Art>
);

/** Every bubble is a small element of its own, so the browser moves it without drawing anything again. */
const bubbles = [
  [27, 86, 22],
  [56, 68, 13],
  [40, 44, 29],
  [69, 23, 15],
  [33, 9, 18],
] as const;
export const Bubbles = ({ className }: ArtProps) => (
  <div aria-hidden className={cn("pointer-events-none aspect-[1/2]", className)}>
    {bubbles.map(([x, y, size], i) => (
      <span
        key={y}
        style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, animation: `rise 5s ${-i}s ease-in infinite both` }}
        className="absolute aspect-square -translate-1/2 rounded-full border-2 border-[#dcebf7] bg-white/20 before:absolute before:top-[16%] before:left-[20%] before:size-[26%] before:rounded-full before:bg-white"
      />
    ))}
  </div>
);

/** The treasure: files, of course. */
export const Chest = (props: ArtProps) => (
  <Art box="0 0 260 210" {...props}>
    <path d="M40 92Q36 24 74 22h112q38 2 34 70z" fill="url(#violet)" />
    <path d="M54 92q-2-52 26-54h100q28 2 26 54z" fill={INK} />
    <g transform="rotate(-9 90 80)">
      <path d="M62 40h36l16 16v60H62z" fill="url(#cream)" />
      <path d="M98 40v16h16M74 72h28M74 84h20" />
    </g>
    <g transform="rotate(8 160 76)">
      <path d="M138 44h34l16 16v58h-50z" fill="url(#pink)" />
      <path d="M172 44v16h16M150 78h26M150 90h16" />
    </g>
    <circle cx={128} cy={82} r={17} fill="url(#yellow)" />
    <path d="M128 72v20M122 78h9q5 5 0 8h-7" strokeWidth={2.4} />
    <path d="M30 92h200v88q0 12-12 12H42q-12 0-12-12z" fill="url(#orange)" />
    <path d="M30 124h200M62 92v100M198 92v100" />
    <path d="M112 92h36v30q0 14-18 14t-18-14z" fill="url(#yellow)" />
    <circle cx={130} cy={112} r={4.500} fill={INK} />
    <path d="M130 114v8" />
  </Art>
);

export const Shells = (props: ArtProps) => (
  <Art box="0 0 330 130" {...props}>
    <path d="M60 14l13 30 33 3-25 21 8 32-29-17-29 17 8-32-25-21 33-3z" fill="url(#orange)" />
    <path d="M52 58h.1M66 56h.1M58 72h.1M72 70h.1" strokeWidth={5} />
    <path d="M196 104q-44-4-42-40 6-36 42-38 36 2 42 38 2 36-42 40z" fill="url(#pink)" />
    <path d="M196 104V28M196 104l-26-66M196 104l26-66M196 104l-40-40M196 104l40-40" strokeWidth={2.4} />
    <path d="M182 104h28l-6 12h-16z" fill="url(#pink)" />
    <path d="M280 104q0-20 20-20t20 20zM6 118h34M262 118h60M120 120h22" />
  </Art>
);
