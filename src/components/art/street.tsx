import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { DUSK } from "./balloons";
import { Art, CREAM, INK, type ArtProps } from "./kit";

/* The street with the shops of the creators: the big front on the page of one shop, and the small ones next door. */

const POP = "oklch(0.8 0.145 var(--h))";
const WINDOW = "0 0 640 400";
const SPRING = "ease-[cubic-bezier(0.3,1.7,0.5,1)]";

/** Striped cloth over a window, in the colour of the shop. An odd number of stripes, so both ends match. */
export const Stripes = ({ count, small, className }: { count: number; small?: number; className?: string }) => (
  <div aria-hidden className={cn("flex drop-shadow-[0_9px_0_rgb(46_44_47/0.16)]", className)}>
    {Array.from({ length: count }, (_, i) => (
      <span key={i} className={cn("-ml-[3px] h-full flex-1 rounded-b-[50%_38%] border-[3px] border-outline first:ml-0", i % 2 ? "bg-[#fff8ec]" : "bg-[oklch(0.8_0.145_var(--h))]", small && i >= small && "max-sm:hidden")} />
    ))}
  </div>
);

/** The wall, the lamp and the empty shelves behind the glass. */
export const ShopInside = (props: ArtProps) => (
  <Art box={WINDOW} line={3.4} {...props}>
    <path d="M-10-10h660v420H-10z" fill="#ffdc92" stroke="none" />
    {Array.from({ length: 9 }, (_, i) => (
      <path key={i} d={`M${18 + i * 76}-10v420`} stroke="#ffd07a" strokeWidth={26} strokeLinecap="butt" />
    ))}
    <path d="M140 62L52 330h176z" fill="#fff8ec" fillOpacity={0.4} stroke="none" />
    <path d="M140-10v34" />
    <path d="M104 60q2-38 36-38t36 38z" fill={POP} />
    <path d="M128 60a12 12 0 0 0 24 0z" fill="#fff8ec" />
    {[158, 282].map((y) => (
      <g key={y}>
        <path d={`M330 ${y + 12}v18h16M592 ${y + 12}v18h-16`} strokeWidth={7} />
        <path d={`M296 ${y}h328v13H296z`} fill="#e9b878" />
      </g>
    ))}
  </Art>
);

/** The counter in front of the creator, with a bell and a jar of pencils. */
export const ShopCounter = ({ open, className }: ArtProps & { open: boolean }) => (
  <Art box={WINDOW} line={3.4} className={className}>
    <path d="M-10 336h660v80H-10z" fill={POP} />
    <path d="M56 350v60M134 350v60M212 350v60M290 350v60M368 350v60M446 350v60M524 350v60M602 350v60" strokeOpacity={0.25} />
    <path d="M-10 318h660v19H-10z" fill="#e9b878" />
    {/* Bell */}
    <path d="M262 318q0-26 26-26t26 26z" fill="url(#yellow)" />
    <path d="M254 312h68v7h-68z" fill="url(#steel)" />
    <path d="M288 292v-7M281 283h14" strokeWidth={5} />
    <path d="M271 309q3-9 12-11" stroke="#fff" strokeWidth={4} />
    {/* The sign turns when the shutter goes up */}
    <path d="M430 338l-20 18M430 338l20 18" />
    {[
      { text: "Closed", color: CREAM, size: 20, turn: "on:-rotate-90 on:opacity-0" },
      { text: open ? "Open" : "Soon", color: open ? "#cbdc5d" : "#ffc85c", size: 25, turn: "rotate-90 opacity-0 on:rotate-0 on:opacity-100" },
    ].map(({ text, color, size, turn }) => (
      <g key={text} className={cn("transition duration-500 on:delay-700", SPRING, turn)} style={{ transformBox: "fill-box", transformOrigin: "50% 0" }}>
        <rect x={386} y={354} width={88} height={36} rx={9} fill={color} />
        <text x={430} y={372 + size * 0.35} textAnchor="middle" fontSize={size} fill={INK} stroke="none" className="font-groovy">
          {text}
        </text>
      </g>
    ))}
  </Art>
);

/** It rolls up when the visitor arrives. */
export const Shutter = ({ className }: ArtProps) => (
  <Art moves box="0 0 640 400" fit="none" line={3.4} className={cn("transition-transform duration-[1100ms] ease-in-out on:-translate-y-[95.5%]", className)}>
    <path d="M-10-10h660v420H-10z" fill="url(#steel)" />
    <path d={Array.from({ length: 11 }, (_, i) => `M-10 ${26 + i * 32}h660`).join("")} strokeOpacity={0.55} />
    <path d="M276 366h88v13h-88z" fill={INK} />
    <path d="M-10 388h660" strokeWidth={6} />
  </Art>
);

/** Light on the glass. */
export const Glass = (props: ArtProps) => (
  <Art box={WINDOW} fit="none" {...props}>
    <path d="M388-10h64L262 410h-64zM476-10h20L306 410h-20z" fill="#fff" fillOpacity={0.2} stroke="none" />
  </Art>
);

/** A few stones to be seen in the plaster. */
export const Bricks = (props: ArtProps) => (
  <Art box="0 0 130 74" line={2.6} {...props}>
    <g strokeOpacity={0.32}>
      <path d="M8 4h46v16H8zM60 4h38v16H60zM30 28h46v16H30zM82 28h40v16H82zM4 52h40v16H4zM50 52h46v16H50z" />
    </g>
  </Art>
);

/** Stands on the shelf while there is still room, 100 by 84. */
export const LittlePlant = (props: ArtProps) => (
  <Art box="0 0 100 84" line={3.4} {...props}>
    <path d="M50 52Q50 30 52 14" strokeWidth={4} />
    <path d="M51 30Q30 28 26 8q22 0 25 22zM52 24q18-2 22-20-20 0-22 20zM50 46Q28 48 18 32q22-6 32 14zM51 42q18 2 28-14-20-4-28 14z" fill="url(#green)" />
    <path d="M30 50h40l-5 31q-1 3-4 3H39q-3 0-4-3z" fill="url(#violet)" />
  </Art>
);

/** An ink pot with a feather, for the guest book. */
export const InkPot = (props: ArtProps) => (
  <Art box="0 0 200 170" {...props}>
    <path d="M10 158q26-22 40-6t30-4 30 4" strokeOpacity={0.5} />
    <g className="origin-[62%_78%] animate-[sway_6s_ease-in-out_infinite]">
      <path d="M122 132Q136 70 178 8" strokeWidth={8} />
      <path d="M130 100Q112 50 178 6q26 44-12 74-14 14-36 20z" fill="url(#pink)" />
      <path d="M126 116Q138 66 172 16M136 82l-10-18M146 64l-10-18M142 78l22-6M154 58l20-8" strokeWidth={2.4} />
    </g>
    <path d="M88 118h68v14q18 6 18 18v10q0 8-8 8H78q-8 0-8-8v-10q0-12 18-18z" fill="url(#violet)" />
    <path d="M82 112h80q4 0 4 4v6q0 4-4 4H82q-4 0-4-4v-6q0-4 4-4z" fill="url(#steel)" />
    <path d="M84 156q0-8 10-12" stroke="#fff" strokeWidth={5} />
  </Art>
);

/** A lamp on the pavement, with its light. */
export const StreetLamp = (props: ArtProps) => (
  <Art box="0 0 130 430" {...props}>
    <circle cx={65} cy={74} r={62} fill="#ffc85c" fillOpacity={0.14} stroke="none" />
    <path d="M65 424V132" strokeWidth={17} />
    <path d="M65 424V132" strokeWidth={11} stroke="#cbc2b3" />
    <path d="M50 200h30M50 214h30" />
    <path d="M34 124L26 52h78l-8 72z" fill="url(#yellow)" />
    <path d="M46 110l-5-44" stroke="#fff" strokeWidth={6} />
    <path d="M18 52Q24 22 65 18q41 4 47 34z" fill="url(#violet)" />
    <path d="M65 18V8" strokeWidth={6} />
    <path d="M30 124h70v13H30z" fill="url(#violet)" />
    <path d="M38 428l8-38h38l8 38z" fill="url(#violet)" />
  </Art>
);

const houses = [
  "M0 420V236h96V206l58-44 58 44v214z",
  "M212 420V150h26v-22h32v22h96v270z",
  "M366 420V262h148v158z",
  "M514 420V208q0-52 62-52t62 52v212z",
  "M638 420V246h40v-30h92v30h34v174z",
];
const lit = [
  [36, 268],
  [140, 268],
  [246, 184],
  [310, 184],
  [246, 254],
  [404, 296],
  [458, 296],
  [560, 214],
  [664, 280],
  [738, 280],
] as const;

/** Roofs far behind the shop, dark in the evening. They begin and end with a wall, so they can stand next to each other. */
export const Roofs = ({ className, style }: ArtProps & { style?: CSSProperties }) => (
  <Art box="0 0 804 420" className={className} style={style}>
    <g fill="#3a3639" stroke={DUSK} strokeWidth={2.6}>
      {houses.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
    {lit.map(([x, y], i) => (
      <rect key={`${x} ${y}`} x={x} y={y} width={26} height={36} rx={5} fill={i % 3 ? "#2e2c2f" : "#ffc85c"} fillOpacity={i % 3 ? 1 : 0.75} stroke={DUSK} strokeWidth={2.4} />
    ))}
  </Art>
);
