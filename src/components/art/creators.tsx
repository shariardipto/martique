"use client";

/* Featured creators: bubbles with a face inside, and the pipes and paint drops around them. */

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, Face, Glove, Limb, own, Star, type ArtProps, type Mouth } from "./kit";

type Ball = [x: number, y: number, r: number];

/** Balls that grow together into one shape with a single outline. */
const Merged = ({ balls, fill, line = 3.5 }: { balls: Ball[]; fill: string; line?: number }) => (
  <>
    {balls.map(([cx, cy, r]) => (
      <circle key={`${cx} ${cy}`} {...{ cx, cy, r }} strokeWidth={line * 2} />
    ))}
    {balls.map(([cx, cy, r]) => (
      <circle key={`${cx} ${cy}`} {...{ cx, cy, r }} fill={fill} stroke="none" />
    ))}
  </>
);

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

/* ---------- Faces for creators without a photo ---------- */

const Bust = ({ skin, top }: { skin: string; top: string }) => (
  <>
    <path d="M22 232c0-52 30-66 78-66s78 14 78 66z" fill={top} />
    <path d="M84 136h32v30q-16 14-32 0z" fill={skin} />
    <circle cx={55} cy={108} r={10} fill={skin} />
    <circle cx={145} cy={108} r={10} fill={skin} />
    <path d="M56 96c0-32 18-46 44-46s44 14 44 46c0 36-18 58-44 58S56 132 56 96z" fill={skin} />
  </>
);

const faces = [
  /* Curls and round glasses */
  <g key="curls">
    <Merged line={3} fill="#e8628f" balls={[[58, 62, 24], [82, 38, 24], [116, 36, 25], [144, 62, 24], [152, 96, 20], [48, 96, 20], [50, 128, 17], [150, 128, 17], [100, 70, 40]]} />
    <Bust skin="url(#blue)" top="url(#yellow)" />
    <path d="M74 170q26 22 52 0l6 6q-32 28-64 0z" fill="url(#cream)" />
    <Merged line={3} fill="#e8628f" balls={[[70, 62, 15], [90, 53, 15], [112, 54, 15], [131, 64, 14]]} />
    <path d="M62 54q8-14 22-18M106 26q12-2 20 6" stroke="#fff" strokeWidth={4} strokeOpacity={0.75} />
    <Face x={100} y={106} look={[2, 1]} />
    <g strokeWidth={3.5}>
      <circle cx={86} cy={106} r={16} />
      <circle cx={115} cy={106} r={16} />
      <path d="M70 104l-14-4M131 104l14-4" />
    </g>
  </g>,
  /* A beanie and a moustache */
  <g key="beanie">
    <path d="M50 104c-4-30 8-52 50-52s54 22 50 52l-10 20H60z" fill="url(#slate)" />
    <Bust skin="url(#orange)" top="url(#green)" />
    <path d="M66 176q34 26 68 0l8-6q-6-10-16-10-26 18-52 0-10 0-16 10z" fill="url(#green)" />
    <path d="M80 184v22M120 184v22" stroke="#fff8ec" strokeWidth={4} />
    <path d="M52 78c-2-40 18-58 48-58s50 18 48 58z" fill="url(#yellow)" />
    <path d="M76 26q-10 18-10 42M100 20v48M124 26q10 18 10 42" strokeWidth={2.5} />
    <rect x={46} y={66} width={108} height={22} rx={10} fill="url(#cream)" />
    <path d="M66 68v18M84 68v18M102 68v18M120 68v18M138 68v18" strokeWidth={2.5} />
    <Face x={100} y={110} look={[-2, 1]} />
    <path d="M100 126c-6-7-20-5-26 5 9 4 20 4 26-1 6 5 17 5 26 1-6-10-20-12-26-5z" fill="url(#slate)" />
  </g>,
  /* Long hair and earrings */
  <g key="long">
    <path d="M42 190c-6-40-4-76 2-104C50 52 70 34 100 34s50 18 56 52c6 28 8 64 2 104z" fill="url(#violet)" />
    <Bust skin="url(#yellow)" top="url(#pink)" />
    <path d="M78 168l22 26 22-26" fill="url(#yellow)" />
    <path d="M100 40c-34-2-50 22-50 58 24-4 42-14 54-32 10 16 24 26 46 32 0-36-16-60-50-58z" fill="url(#violet)" />
    <path d="M58 76q8-22 28-28" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
    <Face x={100} y={110} look={[2, 0]} mouth="open" size={0.94} />
    <circle cx={53} cy={126} r={7} fill="url(#orange)" />
    <circle cx={147} cy={126} r={7} fill="url(#orange)" />
  </g>,
  /* A quiff and headphones */
  <g key="quiff">
    <Bust skin="url(#pink)" top="url(#blue)" />
    <path d="M100 172v60M76 168q-8 20 8 34M124 168q8 20-8 34" />
    <path d="M56 98c-6-24-4-40 6-48-2-22 26-34 52-28 30 6 40 26 34 40 6 10 4 24-4 36-2-16-8-24-18-26-22 8-46 6-58-2-8 6-11 14-12 28z" fill="url(#slate)" />
    <path d="M74 42q14-12 34-9M84 54q16-6 30-3" stroke="#fff" strokeWidth={4} strokeOpacity={0.45} />
    <path d="M46 100C40 40 66 10 100 10s60 30 54 90" strokeWidth={13} />
    <path d="M46 100C40 40 66 10 100 10s60 30 54 90" stroke="#ffb640" strokeWidth={7} />
    <rect x={36} y={90} width={20} height={38} rx={9} fill="url(#orange)" />
    <rect x={144} y={90} width={20} height={38} rx={9} fill="url(#orange)" />
    <Face x={100} y={110} look={[-3, 0]} />
  </g>,
  /* A headscarf */
  <g key="scarf">
    <Bust skin="url(#orange)" top="url(#blue)" />
    <path d="M100 22c-44 0-64 32-64 74 0 32 2 58-6 84 28 24 112 24 140 0-8-26-6-52-6-84 0-42-20-74-64-74z" fill="url(#violet)" />
    <path d="M58 104c0-36 16-50 42-50s42 14 42 50c0 32-18 52-42 52s-42-20-42-52z" fill="url(#orange)" />
    <path d="M58 100q2-44 42-46 40 2 42 46-8-26-42-27-34 1-42 27z" fill="url(#pink)" />
    <path d="M46 150q22 34 62 32M40 176q40 28 92 8" />
    <path d="M54 62q12-22 34-26" stroke="#fff" strokeWidth={5} strokeOpacity={0.65} />
    <Face x={100} y={110} look={[-2, 1]} mouth="open" size={0.92} />
  </g>,
  /* No hair, a big beard */
  <g key="beard">
    <Bust skin="url(#green)" top="url(#orange)" />
    <path d="M70 166q30 22 60 0l10 8q-38 32-80 0z" fill="url(#cream)" />
    <path d="M56 84c-2 22 4 34 15 35 8 1 13-9 29-9s21 10 29 9c11-1 17-13 15-35 13 14 11 36 5 50 1 10-6 17-12 19-2 10-11 15-18 15-4 7-13 8-19 3-6 5-15 4-19-3-7 0-16-5-18-15-6-2-13-9-12-19-6-14-8-36 5-50z" fill="url(#violet)" />
    <path d="M80 146q3 9 9 12M100 146v14M120 146q-3 9-9 12" strokeWidth={2.6} />
    <path d="M70 72q8-16 26-18" stroke="#fff" strokeWidth={5} strokeOpacity={0.75} />
    <Face x={100} y={98} look={[3, 0]} mouth="open" size={0.94} />
  </g>,
  /* A bun and freckles */
  <g key="bun">
    <circle cx={104} cy={30} r={21} fill="url(#orange)" />
    <path d="M92 24q6-8 16-7" stroke="#fff" strokeWidth={4} strokeOpacity={0.75} />
    <path d="M46 118c-8-48 14-74 54-74s62 26 54 74z" fill="url(#orange)" />
    <Bust skin="url(#cream)" top="url(#violet)" />
    <path d="M78 170l22 18 22-18 8 8-18 26-12-14-12 14-18-26z" fill="url(#steel)" />
    <path d="M54 102c-4-38 14-56 46-56s50 18 46 56c-6-20-16-28-30-30-14 10-34 12-46 8-8 4-12 12-16 22z" fill="url(#orange)" />
    <path d="M116 72q12-2 20 8M66 66q8-10 20-13" strokeWidth={2.6} />
    <Face x={100} y={112} look={[2, -1]} />
    <path d="M70 130h.1M77 134h.1M123 134h.1M130 130h.1" strokeWidth={4} stroke="#e25a87" />
    <circle cx={52} cy={126} r={6} fill="url(#yellow)" />
    <circle cx={148} cy={126} r={6} fill="url(#yellow)" />
  </g>,
  /* A cap, worn to the side */
  <g key="cap">
    <path d="M50 108c-6-26 0-48 50-48s56 22 50 48l-10 14H60z" fill="url(#slate)" />
    <Bust skin="url(#violet)" top="url(#green)" />
    <path d="M70 170c-6 14 10 28 30 28s36-14 30-28" fill="url(#cream)" />
    <path d="M52 82c-2-38 18-58 48-58s50 20 48 58z" fill="url(#orange)" />
    <path d="M100 24c-14 12-18 34-18 58M100 24c16 12 20 34 20 58" strokeWidth={2.6} />
    <circle cx={100} cy={23} r={6} fill="url(#yellow)" />
    <path d="M150 74q34 0 36 16-28 8-62 2-40-6-72-2-8-4-6-14 50-8 104-2z" fill="url(#yellow)" />
    <path d="M64 52q8-14 20-18" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
    <Face x={98} y={113} look={[3, 1]} mouth="smile" />
  </g>,
];

/** A drawn face, until a creator adds a photo. A `bare` one has no wall behind it. */
export const CreatorFace = ({ look, bare, className }: { look: number; bare?: boolean; className?: string }) => (
  <Art box="16 14 168 168" className={className}>
    {!bare && <path d="M-10-10h220v220H-10z" fill="url(#steel)" stroke="none" />}
    {faces[look % faces.length]}
  </Art>
);

const sleeves = ["yellow", "green", "pink", "blue", "blue", "orange", "violet", "green"].map((color) => `url(#${color})`);

/** The same creator behind a counter, 200 by 232. The arm is a picture of its own, so it can wave. */
export const Keeper = ({ look, children, className }: ArtProps & { look: number; children?: ReactNode }) => (
  <div aria-hidden className={cn("relative aspect-[200/232]", className)}>
    <Art box="0 0 200 232" className="absolute inset-0 size-full origin-[84%_96%] on:animate-[wave_800ms_900ms_ease-in-out_3] group-hover/window:animate-[wave_800ms_ease-in-out_infinite]">
      <Limb d="M168 226q34-22 28-66" color={sleeves[look % sleeves.length]} width={19} />
      <g transform="translate(196 146) scale(1.35)">
        <Glove x={0} y={0} />
      </g>
    </Art>
    {children ?? (
      <Art box="0 0 200 232" className="absolute inset-0 size-full">
        {faces[look % faces.length]}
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
