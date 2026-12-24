import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Art, CREAM, Face, Glove, Limb, Shoe, type ArtProps } from "./kit";
import { ProductShape } from "./objects";

/* Drawings of the comparison. */

/** One side of the scales: a pan on two strings, with something on it. It hangs from 0, 0. */
const Pan = ({ x, kind }: { x: number; kind: "book" | "poster" }) => (
  <g transform={`translate(${x} 0)`}>
    <g className="weigh" style={{ "--way": -1 } as CSSProperties}>
      <path d="M0 0L-54 118M0 0l54 118" strokeWidth={8} />
      <path d="M0 0L-54 118M0 0l54 118" stroke={CREAM} />
      <g transform="translate(-55 22) scale(0.5)" strokeWidth={6}>
        <ProductShape kind={kind} />
      </g>
      <path d="M-66 116H66q-8 34-66 34t-66-34z" fill="url(#yellow)" />
      <path d="M-50 126q6 10 20 13" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
      <circle r={6} fill="url(#steel)" />
    </g>
  </g>
);

/** Two things on a pair of scales. They swing once, and then one of them turns out to be heavier. */
export const Scales = (props: ArtProps) => (
  <Art box="0 0 420 360" {...props}>
    <Limb d="M188 300v34M232 300v34" color="#8f8bc8" width={11} />
    <Shoe x={186} y={348} />
    <Shoe x={234} y={348} flip />
    <Limb d="M160 232q-26 14-18 44" color="#8f8bc8" />
    <Glove x={143} y={286} turn={190} />
    <Limb d="M260 232q26 14 18 44" color="#8f8bc8" />
    <Glove x={277} y={286} turn={170} flip />
    <path d="M200 60h20l8 120h-36z" fill="url(#steel)" />
    <path d="M154 306q-8 0-7-9l11-106q2-20 22-20h60q20 0 22 20l11 106q1 9-7 9z" fill="url(#violet)" />
    <path d="M170 208q2-20 20-21" stroke="#fff" strokeWidth={6} strokeOpacity={0.7} />
    <Face x={210} y={230} size={1.15} mouth="open" look={[3, -4]} />
    <g transform="translate(210 62)">
      <g className="weigh">
        <rect x={-142} y={-9} width={284} height={18} rx={9} fill="url(#orange)" />
        <Pan x={-126} kind="book" />
        <Pan x={126} kind="poster" />
      </g>
      <circle r={15} fill="url(#pink)" />
      <circle r={5} fill={CREAM} />
    </g>
  </Art>
);

/** On the head of whoever is first. */
export const Crown = ({ className }: ArtProps) => (
  <Art box="0 0 120 84" line={4.5} className={cn("block", className)}>
    <path d="M12 74L6 24l28 20L60 10l26 34 28-20-6 50q-48 9-96 0z" fill="url(#yellow)" />
    <path d="M13 62q47 9 94 0" />
    <circle cx={6} cy={20} r={6} fill="url(#pink)" />
    <circle cx={60} cy={9} r={7} fill="url(#pink)" />
    <circle cx={114} cy={20} r={6} fill="url(#pink)" />
  </Art>
);
