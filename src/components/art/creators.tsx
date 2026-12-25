"use client";

/* Featured creators: bubbles with a face inside, and the pipes and paint drops around them. */

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { armOf, avatarArt } from "./avatars";
import { Art, Face, Glove, Limb, Merged, own, Star, type ArtProps, type Ball, type Mouth } from "./kit";

/** A white shine along the inside of a circle, from one angle to another. `deep` is its width in the middle. */
const Shine = ({ ball: [x, y, r], from, to, deep, line }: { ball: Ball; from: number; to: number; deep: number; line?: number }) => {
  const end = (angle: number) => `${(x + r * Math.cos((angle * Math.PI) / 180)).toFixed(1)} ${(y + r * Math.sin((angle * Math.PI) / 180)).toFixed(1)}`;
  const half = ((to - from) * Math.PI) / 360;
  const rise = r * (1 - Math.cos(half)) - deep;
  const flat = ((r * Math.sin(half)) ** 2 + rise ** 2) / (2 * rise);
  return <path d={`M${end(from)}A${r} ${r} 0 0 1 ${end(to)}A${flat.toFixed(1)} ${flat.toFixed(1)} 0 0 0 ${end(from)}z`} fill="#fff" strokeWidth={line} />;
};

/* ---------- The bubble ---------- */

interface Look {
  tone: [string, string];
  /** Balls that grow out of the ring. */
  grown?: Ball[];
  /** Balls that float next to it. */
  loose?: Ball[];
  glass: [from: number, to: number];
  shines: [ball: Ball, from: number, to: number, deep: number][];
  spots: [x: number, y: number, rx: number, ry: number, turn: number][];
}

const looks: Look[] = [
  {
    tone: ["#ffb233", "#ffdf9d"],
    loose: [[262, 54, 30], [244, 18, 17]],
    glass: [168, 262],
    shines: [[[262, 54, 22], -64, 62, 8]],
    spots: [[240, 13, 5, 6.5, 40]],
  },
  {
    tone: ["#aaa6d6", "#4e4aa3"],
    grown: [[58, 222, 45], [112, 267, 23]],
    glass: [-76, 34],
    shines: [[[58, 222, 34], 128, 236, 9]],
    spots: [[78, 243, 9, 11.5, 28]],
  },
  {
    tone: ["#f7a5c1", "#dd4a7c"],
    grown: [[236, 66, 41], [277, 118, 19]],
    glass: [188, 268],
    shines: [[[236, 66, 30], -118, -8, 8]],
    spots: [[242, 204, 16, 27, 32], [279, 114, 5, 7, 20]],
  },
  {
    tone: ["#ff6a3f", "#ffb78a"],
    loose: [[40, 246, 28], [76, 276, 15]],
    glass: [-118, -6],
    shines: [[[40, 246, 20], 150, 268, 7]],
    spots: [[79, 272, 4.5, 6, 30]],
  },
];

const RING: Ball = [150, 150, 112];

/** The ring around a face. Four looks, so a row never seems copied. */
export function BubbleRing({ look, className }: { look: number; className?: string }) {
  const { tone, grown = [], loose = [], glass, shines, spots } = looks[look % looks.length]!;
  const id = useId();
  const paint = `url(#${id})`;
  return (
    <Art box="0 0 300 300" className={cn("absolute inset-0 size-full", className)} line={3.5}>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="150" y1="20" x2="150" y2="280">
        <stop stopColor={tone[0]} />
        <stop offset="1" stopColor={tone[1]} />
      </linearGradient>
      <mask id={`${id}-hole`}>
        <path d="M-40-40h380v380H-40z" fill="#fff" stroke="none" />
        <circle cx={150} cy={150} r={96} fill="#000" stroke="none" />
      </mask>
      <g mask={`url(#${id}-hole)`}>
        <Merged balls={[RING, ...grown]} fill={paint} />
      </g>
      {loose.length > 0 && <Merged balls={loose} fill={paint} />}
      <circle cx={150} cy={150} r={97} />
      <Shine ball={[150, 150, 97]} from={glass[0]} to={glass[1]} deep={15} />
      {shines.map(([ball, from, to, deep]) => (
        <Shine key={from} {...{ ball, from, to, deep }} line={3} />
      ))}
      {spots.map(([x, y, rx, ry, turn]) => (
        <ellipse key={x} {...{ rx, ry }} transform={`translate(${x} ${y}) rotate(${turn})`} fill="#fff" strokeWidth={3} />
      ))}
    </Art>
  );
}

/** A small bubble around a picture. */
export const MoonRing = ({ look, className }: { look: number; className?: string }) => {
  const [from, to] = looks[look % looks.length]!.tone;
  const id = useId();
  return (
    <Art box="0 0 100 100" className={cn("absolute inset-0 size-full", className)} line={2.6}>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="50" y1="0" x2="50" y2="100">
        <stop stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
      <circle cx={50} cy={50} r={45} strokeWidth={13} />
      <circle cx={50} cy={50} r={45} stroke={`url(#${id})`} strokeWidth={8} />
      <Shine ball={[50, 50, 38]} from={-78} to={8} deep={5} line={1.8} />
    </Art>
  );
};

/* ---------- Behind the counter ---------- */

/** A creator behind a counter, 200 by 232. `look` is the number of an avatar. The arm is a picture of its own, so it can wave. */
export const Keeper = ({ look, children, className }: ArtProps & { look: number; children?: ReactNode }) => (
  <div aria-hidden className={cn("relative aspect-[200/232]", className)}>
    <Art box="0 0 200 232" className="absolute inset-0 size-full origin-[84%_96%] on:animate-[wave_800ms_900ms_ease-in-out_3] group-hover/window:animate-[wave_800ms_ease-in-out_infinite]">
      <Limb {...armOf(look)} width={19} />
      <g transform="translate(196 146) scale(1.35)">
        <Glove x={0} y={0} />
      </g>
    </Art>
    {children ?? (
      <Art box="0 0 200 232" className="absolute inset-0 size-full">
        {avatarArt(look)}
      </Art>
    )}
  </div>
);

/* ---------- Pipes and paint drops ---------- */

/** A drop of paint with a face. Its middle is at 0, 0. */
const Drop = ({ color, look, mouth }: { color: string; look: [number, number]; mouth: Mouth }) => (
  <>
    <path d="M3-52C-2-30-31-14-31 13a31 31 0 0 0 62 0C31-10 8-22 3-52z" fill={color} />
    <path d="M-20 8q2-12 10-19" stroke="#fff" strokeWidth={4.5} />
    <Face x={2} y={10} size={0.66} look={look} mouth={mouth} />
  </>
);

/** A thick pipe with a shine on its outer side. */
const Trunk = ({ d, shine, color }: { d: string; shine: string; color: string }) => (
  <g strokeLinecap="butt">
    <path d={d} strokeWidth={86} />
    <path d={d} stroke={color} strokeWidth={80} />
    <path d={shine} stroke="#fff" strokeOpacity={0.55} strokeWidth={6} strokeLinecap="round" />
  </g>
);

const Bubble = ({ x, y, r, wait, tone }: { x: number; y: number; r: number; wait: number; tone: string }) => (
  <g style={own(`bob ${5 + wait}s ${-wait * 2}s ease-in-out infinite`)}>
    <circle cx={x} cy={y} r={r} fill={tone} />
    <Shine ball={[x, y, r * 0.74]} from={-80} to={20} deep={r * 0.2} line={2} />
  </g>
);

/** Left: a pipe that blows bubbles, with a paint drop in the biggest one. */
export const BubblePipe = (props: ArtProps) => (
  <Art box="0 0 200 470" {...props}>
    <Star x={26} y={-66} r={13} />
    <Star x={176} y={-6} r={7} color="#8f8bc8" wait={1} />
    <Star x={176} y={352} r={10} color="#ff8455" wait={2} />
    <Star x={52} y={506} r={9} wait={3} />
    <Trunk d="M-30 410H36a60 60 0 0 0 60-60V262" shine="M-30 384H36a34 34 0 0 0 34-34V276" color="url(#violet)" />
    <path d="M-2 367v86M32 367q8 40 4 86M53 350h86" strokeWidth={2.6} strokeOpacity={0.55} />
    <rect x={40} y={226} width={112} height={38} rx={3} fill="url(#pink)" />
    <path d="M54 236v18" stroke="#fff" strokeWidth={5} />
    <Bubble x={66} y={198} r={13} wait={0.6} tone="url(#yellow)" />
    <Bubble x={134} y={188} r={20} wait={1.4} tone="url(#orange)" />
    <g style={own("bob 7s ease-in-out infinite")}>
      <circle cx={84} cy={92} r={64} fill="#494c53" stroke="url(#blue)" strokeWidth={8} />
      <g transform="translate(82 98) rotate(-8) scale(.86)">
        <Limb d="M-28 20q-14 2-18-10M28 20q14 6 20-6" color="#e8628f" width={6} />
        <Limb d="M-10 42v12M12 42v12" color="#e8628f" width={6} />
        <Drop color="url(#pink)" look={[4, 0]} mouth="oh" />
      </g>
      <Shine ball={[84, 92, 57]} from={-70} to={26} deep={9} line={2.6} />
      <ellipse cx={42} cy={122} rx={6} ry={10} transform="rotate(-34 42 122)" fill="#fff" strokeWidth={2.6} />
    </g>
  </Art>
);

/** Right: a pipe with a paint drop that looks out and waves. */
export const PeekPipe = (props: ArtProps) => (
  <Art box="0 0 230 560" {...props}>
    <Star x={196} y={-40} r={12} color="#8f8bc8" wait={0.5} />
    <Star x={128} y={18} r={7} wait={1.5} />
    <Star x={92} y={352} r={10} color="#ff8455" wait={2.5} />
    <Star x={70} y={560} r={12} wait={3.5} />
    <g style={own("lean 5s ease-in-out infinite", "100% 60%")}>
      <g style={own("wave 1.8s ease-in-out infinite", "90% 95%")}>
        <Limb d="M40 128Q14 118 16 84" color="#8f8bc8" width={8} />
        <Glove x={14} y={72} turn={-8} />
      </g>
      <g transform="translate(46 148) rotate(-12) scale(1.12)">
        <Drop color="url(#violet)" look={[-4, 1]} mouth="open" />
      </g>
    </g>
    <Trunk d="M96 140H104a66 66 0 0 1 66 66V400a60 60 0 0 0 60 60H260" shine="M110 114a86 86 0 0 1 86 86V396a36 36 0 0 0 34 38" color="url(#yellow)" />
    <path d="M127 214h86M127 330h86M127 352h86M120 97q-10 40 2 86" strokeWidth={2.6} strokeOpacity={0.55} />
    <rect x={72} y={82} width={36} height={116} rx={3} fill="url(#orange)" />
    <path d="M82 96v26" stroke="#fff" strokeWidth={5} />
  </Art>
);
