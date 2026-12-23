"use client";

import type { ObjectKind } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Art, CREAM, Face, Glove, INK, type ArtProps } from "./kit";
import { ProductShape } from "./objects";
import { FoldBody } from "./people";

/* The counter of the shop, on the Products page. */

/** What sticks out of the crate: left, top, turn. */
const inside: [ObjectKind, number, number, number][] = [
  ["frame", 6, 26, -14],
  ["slides", 118, 16, 12],
  ["book", 62, 0, -4],
  ["brackets", 112, 58, 8],
  ["tiles", 22, 62, -6],
];

/** A crate with a bit of everything. Stands on the same floor as the product types: y = 184 of 190. */
export const Crate = (props: ArtProps) => (
  <Art box="0 0 220 190" {...props}>
    {inside.map(([kind, x, y, turn]) => (
      <g key={kind} transform={`translate(${x} ${y}) rotate(${turn} 45 40) scale(.42)`} strokeWidth={6}>
        <ProductShape kind={kind} />
      </g>
    ))}
    <path d="M22 104h176l-6 74q-1 6-7 6H35q-6 0-7-6z" fill="url(#orange)" />
    <path d="M14 94h192q5 0 5 5v11q0 5-5 5H14q-5 0-5-5V99q0-5 5-5z" fill="url(#yellow)" />
    <Face x={110} y={140} size={0.9} look={[2, -2]} />
  </Art>
);

/** Fold looks over the edge of something. The bottom of the picture is that edge, the body goes on behind it. */
export const FoldPeek = ({ className, ...props }: ArtProps) => (
  <Art box="10 40 176 116" className={cn("overflow-visible", className)} {...props}>
    <FoldBody look={[-4, 5]} />
  </Art>
);

/** The hands of Fold, in front of that edge. */
export const FoldHands = (props: ArtProps) => (
  <Art box="10 40 176 116" {...props}>
    <Glove x={30} y={158} turn={-6} flip />
    <Glove x={166} y={158} turn={6} />
  </Art>
);

/** Striped cloth along the front of the counter, in the colour of the page. */
export const Valance = ({ className }: ArtProps) => (
  <svg aria-hidden className={cn("pointer-events-none block h-[43px] w-full", className)} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <defs>
      <pattern id="valance" width="112" height="44" patternUnits="userSpaceOnUse">
        <path d="M0-4h56v22q0 22-28 22T0 18z" style={{ fill: "oklch(0.8 0.145 var(--h))" }} />
        <path d="M56-4h56v22q0 22-28 22T56 18z" fill={CREAM} />
        <path d="M8-4v20M20-4v26M36-4v26M48-4v20" strokeWidth={2} strokeOpacity={0.14} />
      </pattern>
    </defs>
    <rect width="100%" height="43" fill="url(#valance)" stroke="none" />
  </svg>
);
