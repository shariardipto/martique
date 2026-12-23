"use client";

import { cn } from "@/lib/utils";
import { Art, CREAM, Face, INK, type ArtProps } from "./kit";
import { BitBody } from "./people";

/* The product page: an open box on the counter, with the till next to it. */

/** The left flap of an open box, seen from the front. The corner of the box is at 46, 46. */
export const Flap = (props: ArtProps) => (
  <Art box="0 0 72 48" {...props}>
    <path d="M46 46L70 22 24 4 2 30z" fill="#e3d9c6" />
    <path d="M17 24l30 11" strokeWidth={2.4} strokeOpacity={0.25} />
  </Art>
);

/** The lever at the side of the till. It turns on its lower left corner. */
export const Crank = (props: ArtProps) => (
  <Art box="0 0 46 84" {...props}>
    <path d="M2 72h14L30 24" strokeWidth={15} />
    <path d="M2 72h14L30 24" stroke="#cbc2b3" strokeWidth={9} />
    <circle cx={32} cy={16} r={13} fill="url(#pink)" />
    <path d="M25 14q2-6 7-7" stroke="#fff" strokeWidth={3.4} />
  </Art>
);

/** The till looks at its price, and is happy when somebody is about to buy. Both faces are there, `buy` says which one is seen. */
export const TillFace = ({ className }: ArtProps) => (
  <span aria-hidden className={cn("relative block", className)}>
    <Art box="-42 -30 84 66" className="absolute inset-0 size-full buy:invisible">
      <Face x={0} y={0} look={[4, 1]} />
    </Art>
    <Art box="-42 -30 84 66" className="invisible absolute inset-0 size-full buy:visible">
      <Face x={0} y={0} look={[0, 5]} mouth="open" />
    </Art>
  </span>
);

/** What is in the drawer. */
export const Coins = (props: ArtProps) => (
  <Art box="0 0 260 34" {...props}>
    {[22, 58, 94, 130, 166, 202, 238].map((x, i) => (
      <g key={x} transform={`translate(${x} ${i % 2 ? 19 : 17})`}>
        <circle r={14.5} fill={i % 3 === 1 ? "url(#steel)" : "url(#yellow)"} />
        <circle r={8.5} strokeWidth={2} strokeOpacity={0.45} />
      </g>
    ))}
  </Art>
);

const points = Array.from({ length: 28 }, (_, i) => {
  const angle = (i * Math.PI) / 14;
  const r = i % 2 ? 41 : 48;
  return `${(50 + r * Math.cos(angle)).toFixed(1)} ${(50 + r * Math.sin(angle)).toFixed(1)}`;
}).join("L");
/** A sticker with a jagged edge. */
export const Burst = (props: ArtProps) => (
  <Art box="0 0 100 100" {...props}>
    <path d={`M${points}z`} fill="url(#orange)" />
    <path d="M20 40q5-14 18-20" stroke="#fff" strokeWidth={4} strokeOpacity={0.8} />
  </Art>
);

/** Bit has something to say, but nobody has said anything yet. */
export const BitWaiting = (props: ArtProps) => (
  <Art box="0 0 420 232" {...props}>
    <BitBody look={[4, -3]} />
    <path d="M250 24h128q24 0 24 24v52q0 24-24 24H266l-34 26 8-34q-14-6-14-20V48q0-24 24-24z" fill={CREAM} />
    {[276, 314, 352].map((x) => (
      <circle key={x} cx={x} cy={74} r={7.5} fill={INK} stroke="none" />
    ))}
  </Art>
);
