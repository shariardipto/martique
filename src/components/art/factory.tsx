"use client";

/*
 * The factory: the rainbow falls into a funnel and runs along one pipe, through a glass tube, to the machine where Bit mixes it.
 * From there it goes down to the machine that packs the featured products. A branch of the pipe fills the ball machine.
 * The big drawing stands still. Whatever moves is a picture of its own on top of it, so the browser never has to paint the big one again.
 */

import { useId, type CSSProperties } from "react";
import { STROKE } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { Art, CREAM, Face, Glove, INK, Limb, own, Pipe, SAND, Shoe, type ArtProps } from "./kit";
import { FLOWN, PaintFlow } from "./paint-flow";
import { Ribbon, type Point, type RibbonProps } from "./ribbon";

/** The four paints, in the colours of the rainbow. They follow the hue of the page. */
const PAINT = ["0.66 0.1 calc(var(--h) - 122)", "0.77 0.12 calc(var(--h) - 42)", "0.74 0.165 calc(var(--h) - 5)", "0.86 0.14 calc(var(--h) + 37)"].map((color) => `oklch(${color})`);

/** One of the paints. A new colour reaches it after so many seconds. */
const painted = (color: string | undefined, after = 0): CSSProperties => ({ fill: color, transition: `fill 450ms ${after}s` });

/* ---------- Parts ---------- */

/** The ring where two pipes meet. */
export const Ring = ({ x, y, upright, size = 40 }: { x: number; y: number; upright?: boolean; size?: number }) => (
  <rect x={upright ? x - size / 2 : x - 4.5} y={upright ? y - 4.5 : y - size / 2} width={upright ? size : 9} height={upright ? 9 : size} rx={3.5} fill="url(#steel)" />
);

/** A soft swelling in a pipe, as if something is passing through. */
const Bulge = ({ x, y, upright }: { x: number; y: number; upright?: boolean }) => (
  <g transform={`translate(${x} ${y})${upright ? " rotate(90)" : ""}`}>
    <path d="M-46-12C-24-12-22-27 0-27S24-12 46-12V12C24 12 22 27 0 27S-24 12-46 12z" fill={CREAM} stroke="none" />
    <path d="M-46-12C-24-12-22-27 0-27S24-12 46-12M-46 12C-24 12-22 27 0 27S24 12 46 12" />
    <path d="M-14-18Q-6-21 2-21" stroke="#fff" strokeWidth={4} />
  </g>
);

export const Gauge = ({ x, y, r = 25, color = "url(#orange)" }: { x: number; y: number; r?: number; color?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="url(#cream)" />
    <circle r={r * 0.66} fill={color} />
    <g style={own("needle 2.6s ease-in-out infinite", "0% 100%")}>
      <path d={`M0 0L${r * 0.32} ${-r * 0.32}`} />
    </g>
  </g>
);

/** Steam in one piece: the balls share a single outline, and each one breathes at its own pace. A `calm` one keeps its shape. */
export const Plume = ({ x, y, size = 1, flip, calm }: { x: number; y: number; size?: number; flip?: boolean; calm?: boolean }) => {
  const balls: [number, number, number][] = [
    [0, 0, 8],
    [11, -15, 13],
    [32, -31, 19],
    [58, -40, 20],
    [44, -20, 13],
    [86, -48, 25],
    [100, -78, 21],
    [74, -66, 14],
    [126, -112, 7],
  ];
  const ball = ([cx, cy, r]: [number, number, number], i: number, line?: boolean) => (
    <circle key={i} {...{ cx, cy, r }} fill="#fff" stroke={line ? INK : "none"} strokeWidth={line ? 6 / size : 0} style={calm ? undefined : own(`breathe ${3 + (i % 3) * 0.7}s ${-i * 0.6}s ease-in-out infinite`)} />
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
      {balls.map((item, i) => ball(item, i, true))}
      {balls.map((item, i) => ball(item, i))}
    </g>
  );
};

/** The funnel. Its mouth is at x, y. */
export const Funnel = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d="M4-68L80-17V17L4 68z" fill="url(#funnel)" />
    <path d="M20-44v18M20-12v44" stroke="#fff" strokeWidth={4.5} />
    <rect x={-7} y={-76} width={14} height={152} rx={7} fill="url(#yellow)" />
    <rect x={84} y={-13} width={20} height={26} fill="url(#steel)" />
    <Ring x={83} y={0} size={44} />
    <Ring x={105} y={0} size={44} />
  </g>
);

/** A joint of steel around the pipe, with a ring on both ends. */
const Joint = ({ x, y, upright, half = 34 }: { x: number; y: number; upright?: boolean; half?: number }) => (
  <g transform={`translate(${x} ${y})${upright ? " rotate(90)" : ""}`}>
    <rect x={-half} y={-17} width={half * 2} height={34} fill="url(#steel)" />
    <Ring x={-half - 4} y={0} size={46} />
    <Ring x={half + 4} y={0} size={46} />
  </g>
);

const slide = (y: number): CSSProperties => ({ transform: `translateY(${y}px)`, transition: "transform 500ms cubic-bezier(.3,1.5,.5,1)" });

/** The machine that mixes the colours: four sliders, two dials, a lamp and a coil. Its feet are at 0, 0. */
const Mixer = ({ levels, busy }: { levels: number[]; busy: boolean }) => (
  <g>
    <rect x={-80} y={-18} width={160} height={36} fill="url(#steel)" />
    <Ring x={-82} y={0} size={50} />
    <Ring x={82} y={0} size={50} />
    {[-44, 44].map((x) => (
      <g key={x}>
        <path d={`M${x - 17}-32V-10a17 17 0 0 0 34 0V-32z`} fill={CREAM} />
        <rect x={x - 22} y={-37} width={44} height={8} rx={3} fill="url(#steel)" />
      </g>
    ))}
    <g style={busy ? own("shake 420ms ease-in-out 2", "50% 100%") : undefined}>
      {/* the coil on top */}
      <path d="M-6-124v-13q0-9 9-9t9 9v13M44-124v-13q0-9 9-9t9 9v13" fill={CREAM} />
      <path d="M3-146c0-18 18-22 20-9 1 10-13 10-12-1 2-16 34-16 36 0 1 11-13 11-12 1 2-13 18-9 18 9" />
      {/* the lamp */}
      {busy && <path d="M-50-176v-11M-72-168l-7-8M-28-168l7-8" strokeWidth={4} />}
      <path d="M-62-140v-12a12 12 0 0 1 24 0v12z" fill={busy ? "#ffe26b" : "url(#yellow)"} />
      <path d="M-55-152q1-6 6-7" stroke="#fff" />
      <rect x={-67} y={-141} width={34} height={7} rx={3} fill="url(#steel)" />
      <path d="M-60-134v10h20v-10" fill="url(#steel)" />
      {/* the box */}
      <rect x={-76} y={-124} width={152} height={88} rx={6} fill="url(#steel)" />
      <rect x={-63} y={-111} width={88} height={62} rx={7} fill={INK} />
      {PAINT.map((color, i) => (
        <g key={color}>
          <path d={`M${-49 + i * 20}-101v42`} stroke="#5b5659" strokeWidth={4} />
          <g style={slide(levels[i]!)}>
            <rect x={-57 + i * 20} y={-86} width={16} height={11} rx={4} style={painted(color)} stroke="none" />
          </g>
        </g>
      ))}
      <circle cx={50} cy={-97} r={13} fill="url(#cream)" />
      <circle cx={50} cy={-97} r={7} fill="url(#yellow)" />
      <circle cx={50} cy={-63} r={13} fill="url(#cream)" />
      <circle cx={50} cy={-63} r={7} fill="url(#pink)" />
      <path d="M-76-86l-16 8v24l16 8z" fill="url(#cream)" />
    </g>
  </g>
);

const turned = (degrees: number, ms: number): CSSProperties => ({ transform: `rotate(${degrees}deg)`, transformOrigin: "0 0", transition: `transform ${ms}ms cubic-bezier(.4,0,.3,1.25)` });

/**
 * Bit at the lever. His feet are at 0, 0. The lever turns around its foot and his arm around his shoulder, over the same time,
 * and both ends of the way are chosen so that his hand is on the lever.
 */
const Worker = ({ pulled }: { pulled: boolean }) => (
  <g>
    <Limb d="M-17-40V-10M19-40V-10" color="#8f8bc8" width={9} />
    <Shoe x={-18} y={0} color="url(#pink)" />
    <Shoe x={20} y={0} flip color="url(#pink)" />
    {/* the free arm: up when it works */}
    <g transform="translate(-50 -84)">
      <g style={turned(pulled ? 132 : 0, 320)}>
        <Limb d="M0 0q-25 6-28 36" color="#8f8bc8" />
        <Glove x={-29} y={46} turn={188} />
      </g>
    </g>
    <path d="M-54-144q0-10 10-10H34l22 22v90q0 10-10 10H-44q-10 0-10-10z" fill="url(#violet)" />
    <path d="M-28-154h56v32q0 5-5 5h-46q-5 0-5-5z" fill="url(#steel)" />
    <rect x={8} y={-147} width={12} height={21} rx={3} fill={INK} />
    <path d="M-39-32V-92q0-7 7-7h66q7 0 7 7v60z" fill="url(#cream)" />
    <path d="M-46-138v24" stroke="#fff" strokeWidth={4} strokeOpacity={0.7} />
    <Face x={1} y={-72} size={0.84} mouth={pulled ? "open" : "smile"} look={pulled ? [0, -3] : [3, 0]} />
    <g transform="translate(92 -43)">
      <g style={turned(pulled ? -86.6 : 0, 260)}>
        <path d="M0 0L-13-72" strokeWidth={9} />
        <path d="M0 0L-13-72" stroke="#d3cabb" strokeWidth={3.5} />
        <circle cx={-13.6} cy={-75} r={10} fill="url(#orange)" />
        <path d="M-19-78q1-4 4-4" stroke="#fff" />
        <circle r={4.5} fill={CREAM} />
      </g>
    </g>
    <g transform="translate(50 -74)">
      <g style={turned(pulled ? 146.6 : 0, 260)}>
        <Limb d="M-2 0Q22 8 30-18" color="#8f8bc8" />
        <Glove x={30} y={-25} turn={38} />
      </g>
    </g>
  </g>
);

/** Bit and his machine on their piece of pipe. The feet of the machine are at 0, 0, and the pipe is at y 0. */
export const MixingDesk = ({ levels, pulled, ...props }: ArtProps & { levels: number[]; pulled: boolean }) => (
  <Art box="-330 -218 420 244" {...props}>
    <Mixer levels={levels} busy={pulled} />
    <g transform="translate(-202 -12) scale(1.26)" strokeWidth={2.5}>
      <Worker pulled={pulled} />
    </g>
  </Art>
);

/** Tools that grow out of the bend like leaves. */
const Sprouts = () => (
  <g>
    <g transform="rotate(-58)">
      <path d="M-5 0L-7-84H7L5 0z" fill="url(#violet)" />
      <path d="M-9-84h18v-15H-9z" fill="url(#steel)" />
      <path d="M-9-99c-7-16 2-22 6-38 12 8 22 24 12 38z" fill="url(#pink)" />
    </g>
    <g transform="rotate(-24)">
      <path d="M-10 0V-112L0-140l10 28V0z" fill="url(#cream)" />
      <path d="M-10 0V-112q5 6 10 0 5 6 10 0V0z" fill="url(#orange)" />
      <path d="M-3.5-130L0-140l3.5 10z" fill={INK} />
      <path d="M0-102V0" />
    </g>
  </g>
);

/** The wheel of a valve, to turn on top of a `Joint`. */
export const ValveWheel = (props: ArtProps) => (
  <Art box="-40 -40 80 80" {...props}>
    <path fillRule="evenodd" d="M0-36a36 36 0 1 0 .1 0zM0-27a27 27 0 1 1-.1 0z" fill="url(#yellow)" />
    <path d="M-3.5-27h7v17h-7zM-3.5 10h7v17h-7zM-27-3.5h17v7h-17zM10-3.5h17v7H10z" fill="url(#yellow)" />
    <circle r={11} fill="url(#yellow)" />
  </Art>
);

export const Needle = (props: ArtProps) => (
  <Art box="-20 -20 40 40" {...props}>
    <path d="M0 0L8-9" />
  </Art>
);

/** Steam from the chimney. It leaves at the lower right corner. */
export const Chimney = (props: ArtProps) => (
  <Art box="-170 -160 180 170" {...props}>
    <Plume x={0} y={0} size={1.2} flip calm />
  </Art>
);

/* Four paints side by side with waves between them. One wave is 120 long, and there are four of them. */
const wave = (y: number, back?: boolean) => (back ? `L480 ${y}q-30 6-60 0${"t-60 0".repeat(7)}` : `M0 ${y}q30-6 60 0${"t60 0".repeat(7)}`);
const Paint = ({ top, band, after }: { top: number; band: number; after?: number }) =>
  PAINT.map((color, i) => <path key={color} d={`${wave(top + i * band)}${wave(top + (i + 1) * band, true)}z`} style={painted(color, after)} strokeWidth={2.4} />);

/** A piece of glass pipe: you see the paint run to the left. The pipe is at half its height. */
export const PaintTube = ({ className, style }: ArtProps) => (
  <div aria-hidden className={cn("pointer-events-none", className)} style={style}>
    <div className="absolute inset-x-[2.6%] inset-y-[10%] overflow-hidden rounded-[0.6em] bg-[#dfeaf2]">
      <svg viewBox="0 0 480 52" className="absolute inset-y-0 left-0 h-full w-auto max-w-none motion-safe:animate-[ticker_16s_linear_infinite]" fill="none" stroke={INK}>
        <Paint top={9} band={11} after={FLOWN} />
      </svg>
    </div>
    <Art box="0 0 236 64" className="relative block w-full">
      <rect x={6} y={6} width={224} height={52} rx={9} />
      <path d="M22 16h74M108 16h12" stroke="#fff" strokeWidth={5} />
      <Ring x={6} y={32} size={64} />
      <Ring x={230} y={32} size={64} />
    </Art>
  </div>
);

/** Paint that pours out of a tap: 28 wide and as high as its box. */
export const PaintStream = ({ className, style }: ArtProps) => (
  <div aria-hidden className={cn("pointer-events-none overflow-hidden", className)} style={style}>
    <svg viewBox="0 0 28 480" className="absolute top-0 left-0 w-full motion-safe:animate-[pour_9s_linear_infinite]" fill="none" stroke={INK}>
      <g transform="translate(28 0) rotate(90)">
        <Paint top={3} band={5.5} after={FLOWN} />
      </g>
    </svg>
  </div>
);

/** A bucket that catches the paint. Its floor is at 0, 0. */
const Bucket = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-31-58c-10-34 72-34 62 0" />
    <path d="M-34-58H34L27-4q-1 4-5 4h-44q-4 0-5-4z" fill="url(#steel)" />
    <path d="M-25-46l4 32" stroke="#fff" strokeWidth={4.5} strokeOpacity={0.8} />
    <ellipse cy={-58} rx={34} ry={8} style={painted(PAINT[2], FLOWN)} />
    <path d="M-30-54v13a5 5 0 0 0 10 0v-9zM8-50v20a5.500 5.500 0 0 0 11 0v-22z" style={painted(PAINT[1], FLOWN)} strokeWidth={2.4} />
    <path d="M-20-50v7a4.500 4.500 0 0 0 9 0v-7z" style={painted(PAINT[0], FLOWN)} strokeWidth={2.4} />
  </g>
);

const balls: [x: number, y: number, paint: string][] = [
  [-66, 74, "violet"],
  [-28, 86, "yellow"],
  [12, 84, "pink"],
  [52, 78, "green"],
  [80, 48, "orange"],
  [-84, 40, "orange"],
  [-48, 45, "pink"],
  [-9, 50, "blue"],
  [31, 46, "yellow"],
  [62, 14, "violet"],
  [-68, 6, "green"],
  [-29, 11, "orange"],
  [10, 13, "violet"],
  [-47, -27, "yellow"],
  [26, -25, "pink"],
];

const signs: Record<number, string> = {
  7: "M-16 44h14M-16 50h14M-16 56h8",
  9: "M56 9l12 5-12 5z",
  10: "M-75-1l-4 7 4 7M-61-1l4 7-4 7",
  13: "M-54-34h14v14h-14zM-54-29h14",
};

/** The ball machine: a glass ball full of digital goods. The middle of the ball is at 0, 0, and its floor at y 242. `turns`: how often somebody turned the crank. */
export const BallMachine = ({ turns, ...props }: ArtProps & { turns: number }) => {
  const glass = useId();
  return (
    <Art box="-100 -122 214 366" {...props}>
      <clipPath id={glass}>
        <circle r={91} />
      </clipPath>
      {/* glass and what is in it */}
      <circle r={94} fill="#dfeaf2" />
      <g key={turns} clipPath={`url(#${glass})`}>
        {balls.map(([cx, cy, paint], i) => (
          <g key={i} className="balls" style={{ "--hop": `${-9 - ((i * 7) % 5) * 5}px`, animationName: turns ? "balls" : undefined, animationDelay: `${(i * 5) % 7}0ms` } as CSSProperties}>
            <circle {...{ cx, cy }} r={20} fill={`url(#${paint})`} />
            {signs[i] && <path d={signs[i]} strokeWidth={2.6} />}
            {i === 14 && <path d="M26-16c-11-7-11-16-5-17q4 0 5 4 1-4 5-4c6 1 6 10-5 17z" fill="#fff" strokeWidth={2.6} />}
            {(i === 11 || i === 8) && (
              <text x={cx} y={cy + 6} className="font-groovy" fill={INK} stroke="none" textAnchor="middle" fontSize={17}>
                {i === 11 ? "Aa" : "&"}
              </text>
            )}
          </g>
        ))}
      </g>
      <circle r={94} />
      <path d="M-70-34A78 78 0 0 1-34-70" stroke="#fff" strokeWidth={9} />
      <path d="M-77-14v2" stroke="#fff" strokeWidth={9} />
      {/* lid */}
      <path d="M-48-84a50 34 0 0 1 96 0z" fill="url(#orange)" />
      <path d="M-30-94q7-9 17-12" stroke="#fff" strokeWidth={5} />
      <rect x={-56} y={-88} width={112} height={12} rx={5} fill="url(#steel)" />
      {/* body */}
      <path d="M-52 96H52L74 226H-74z" fill="url(#orange)" />
      <path d="M52 96l22 130H44L30 96z" fill="#c9412a" fillOpacity={0.28} stroke="none" />
      <path d="M-40 112l-14 84" stroke="#fff" strokeWidth={6} strokeOpacity={0.75} />
      <rect x={-66} y={84} width={132} height={14} rx={5} fill="url(#steel)" />
      <circle cy={136} r={27} fill="url(#cream)" />
      <path transform="translate(0 136) scale(0.36) translate(-55.5 -50)" d={STROKE} fill={INK} stroke="none" />
      <path d="M-26 226v-28a26 22 0 0 1 52 0v28z" fill={INK} />
      <path d="M-88 226H88q6 0 6 6v8H-94v-8q0-6 6-6z" fill="url(#steel)" />
      {/* the crank */}
      <g transform="translate(62 166)">
        <g className="crank" style={{ transform: `rotate(${turns * 360}deg)`, transformOrigin: "0 0", transition: "transform 620ms cubic-bezier(.4,.1,.3,1.1)" }}>
          <path d="M0 0h30v-24" strokeWidth={12} />
          <path d="M0 0h30v-24" stroke="#d3cabb" strokeWidth={6} />
          <circle cx={30} cy={-32} r={12} fill="url(#yellow)" />
        </g>
        <circle r={9} fill="url(#steel)" />
      </g>
    </Art>
  );
};

/** The ball that comes out, in the colour of its product. It flies through the box of the machine (`toss` in globals.css). */
export const Ball = (props: ArtProps) => (
  <Art box="-22 -22 44 44" {...props}>
    <circle r={20} style={{ fill: "oklch(0.8 0.13 var(--h))" }} />
    <path d="M-20 0h40" />
    <path d="M-12-8q3-6 9-7" stroke="#fff" strokeWidth={4} />
  </Art>
);

/** A sign on a post. Its floor is at the lower edge. */
export const SurpriseSign = (props: ArtProps) => (
  <Art box="0 0 134 92" {...props}>
    <path d="M57 56h12v34H57z" fill="#e9b878" />
    <g transform="rotate(-4 64 34)">
      <path d="M4 8q0-4 4-4h102l20 27-20 27H8q-4 0-4-4z" fill="url(#cream)" />
      <text x={59} y={27} className="font-groovy" fill={INK} stroke="none" textAnchor="middle" fontSize={20}>
        Surprise
      </text>
      <text x={59} y={48} className="font-groovy" fill={INK} stroke="none" textAnchor="middle" fontSize={20}>
        me!
      </text>
    </g>
  </Art>
);

const Gear = ({ x, y, size = 1, turn = 0 }: { x: number; y: number; size?: number; turn?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <g transform={`rotate(${turn})`}>
      {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle) => (
        <path key={angle} transform={`rotate(${angle})`} d="M-8-30l2-11q.5-3 3-3h6q2.5 0 3 3l2 11z" />
      ))}
      <circle r={33} />
    </g>
    <circle r={32} stroke="none" />
    <circle r={18} />
    <circle r={12} fill={SAND} />
  </g>
);

type Wheel = [x: number, y: number, r: number];

/** A belt that touches two wheels. */
const Belt = ({ from: [x1, y1, r1], to: [x2, y2, r2] }: { from: Wheel; to: Wheel }) => {
  const middle = Math.atan2(y2 - y1, x2 - x1);
  const open = Math.acos((r1 - r2) / Math.hypot(x2 - x1, y2 - y1));
  const side = (turn: number) => {
    const [cos, sin] = [Math.cos(middle + turn), Math.sin(middle + turn)];
    return `M${(x1 + r1 * cos).toFixed(1)} ${(y1 + r1 * sin).toFixed(1)}L${(x2 + r2 * cos).toFixed(1)} ${(y2 + r2 * sin).toFixed(1)}`;
  };
  return <path d={side(open) + side(-open)} fill="none" />;
};

/** Pale tools behind it all. */
const Backdrop = () => (
  <g fill="#eee2cf" stroke="#d2c5b0">
    <Belt from={[300, 1404, 28]} to={[396, 1360, 20]} />
    <Gear x={300} y={1404} size={0.86} />
    <circle cx={396} cy={1360} r={20} />
    <circle cx={396} cy={1360} r={9} fill={SAND} />
    <Gear x={972} y={1366} size={0.95} turn={8} />
    <Gear x={910} y={1406} size={0.6} />
    <Gear x={984} y={1696} size={0.84} />
    <Gear x={927} y={1741} size={0.55} />
    <g transform="translate(346 1676) rotate(24)">
      <path d="M-56-44H-9M9-44h47" fill="none" />
      <circle cx={-61} cy={-44} r={5} />
      <circle cx={61} cy={-44} r={5} />
      <path d="M-8-52H8v16H-8zM0-36l24 46-14 30h-20l-14-30zM-12 46h24v13h-24zM0-36V4" />
      <circle cy={11} r={8} fill={SAND} />
    </g>
    <path d="M1086 1396l3 11 11 3-11 4-3 11-4-11-11-4 11-3zM500 1372l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="none" />
  </g>
);

/* ---------- The scenes ---------- */

const FIELD = "M-10 1088C150 1082 300 1086 430 1050c84-24 96-62 40-92-54-30-10-66 130-70 300-10 620 22 850 2V1373H-10z";

/** Under the title, round the bend, down to the factory, and thin into the funnel. */
const down: Point[] = [
  [-150, 40],
  [40, 270], [250, 584], [620, 584],
  [730, 584], [840, 584], [946, 584],
  [1012, 584], [1066, 638], [1066, 704],
  [1066, 770], [1012, 818], [946, 822],
  [876, 826], [738, 826], [738, 922],
  [738, 978], [800, 1006], [880, 1008],
  [990, 1010], [1024, 1040], [1060, 1082],
  [1090, 1116], [1130, 1140], [1190, 1140],
];

const ribbons: RibbonProps[] = [
  { id: "sky-b", flip: true, width: 23, wait: 0.35, shade: [900, 0, 1440, 200], track: [[800, -140], [1075, 345, 92], [1245, -85, 84], [1560, 240]] },
  { id: "sky-a", flow: down, width: [50, 47, 44, 40, 37, 30, 25, 14, 7], shade: [60, 300, 1100, 1000], fade: [1120, 1130, 1190, 1140] },
];
const area: [number, number, number, number] = [0, 0, 1440, 1160];

/** On computers. The pictures on top of it are placed in the same units (features/home/hero.tsx). */
export const Factory = ({ className }: ArtProps) => (
  <div className={className}>
    <Art box="0 0 1440 1800" className="block w-full">
      <path d={FIELD} fill={SAND} stroke="none" />
      <Backdrop />
      {ribbons.map((ribbon) => (
        <Ribbon key={ribbon.id} {...ribbon} />
      ))}
    </Art>
    <PaintFlow ribbons={ribbons} wide={1440} area={area} />
    <Art box="0 0 1440 1800" className="absolute inset-0 w-full">
      <g transform="translate(152 1284)">
        <Sprouts />
      </g>
      {/* One pipe: round the bend behind the funnel, along the floor of the factory, and down to the tap. */}
      <Pipe d="M1258 1262V1330" />
      <Pipe d="M1294 1140H1326a59 59 0 0 1 0 118H186a44 44 0 0 0-44 44V1546" />
      <Funnel x={1190} y={1140} />
      <Joint x={1258} y={1258} />
      <Ring x={1258} y={1328} upright size={40} />

      {/* the boiler with its chimney */}
      <path d="M684 1158v90h24v-80l-5-5 5-5z" fill="url(#steel)" />
      <Ring x={696} y={1206} upright size={38} />
      <Joint x={696} y={1258} half={38} />
      <circle cx={696} cy={1258} r={27} fill="url(#cream)" />
      <circle cx={696} cy={1258} r={18} fill="url(#orange)" />

      {/* down to the machine that packs the featured products */}
      <Bulge x={142} y={1356} upright />
      <Joint x={142} y={1452} upright />
      <Ring x={142} y={1546} upright size={44} />
      <Pipe d="M142 1712v12a22 22 0 0 1-22 22H64a24 24 0 0 0-24 24V1801" />
      <g transform="translate(142 1648) scale(.7)" strokeWidth={4.3}>
        <Funnel x={0} y={0} turn={90} />
      </g>
      <Ring x={40} y={1800} upright size={40} />

      {/* the floor of the ball machine */}
      <path d="M1040 1686H1406M1424 1686h18M1004 1686h16" />
    </Art>
  </div>
);

const downSmall: Point[] = [
  [-174, -290],
  [-80, -140], [40, -75], [220, -75],
  [280, -75], [330, -75], [380, -75],
  [436, -75], [476, -34], [476, 16],
  [476, 70], [428, 92], [414, 144],
  [398, 204], [452, 236], [452, 300],
  [452, 336], [452, 366], [452, 400],
];

const smallRibbons: RibbonProps[] = [{ id: "sky-c", flow: downSmall, width: [27, 26, 25, 23, 19, 13, 6], shade: [0, -130, 530, 400], fade: [452, 350, 452, 400] }];
const smallArea: [number, number, number, number] = [0, -230, 534, 635];

/** The same factory for phones and tablets. */
export const SmallFactory = ({ className }: ArtProps) => (
  <div className={className}>
    <Art box="0 0 534 872" className="block w-full">
    <path d="M-14 393C80 347 173 347 267 373S453 400 548 360V876H-14z" fill={SAND} stroke="none" />
    <g fill="#eee2cf" stroke="#d2c5b0">
      <Belt from={[150, 748, 28]} to={[240, 712, 18]} />
      <Gear x={150} y={748} size={0.86} />
      <circle cx={240} cy={712} r={18} />
      <circle cx={240} cy={712} r={8} fill={SAND} />
      <path d="M196 806l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="none" />
    </g>
      <Ribbon {...smallRibbons[0]!} />
    </Art>
    <PaintFlow ribbons={smallRibbons} wide={534} area={smallArea} />
    <Art box="0 0 534 872" className="absolute inset-0 w-full">
      <Pipe d="M452 496V672" />
      <Pipe d="M452 620H78a44 44 0 0 0-44 44V732" />
      <Joint x={452} y={620} half={26} />
      <g transform="translate(452 404) scale(.92)">
        <Funnel x={0} y={0} turn={90} />
      </g>
      <circle cx={452} cy={556} r={24} fill="url(#cream)" />
      <circle cx={452} cy={556} r={16} fill="url(#orange)" />
      <Ring x={452} y={670} upright size={34} />
      <Ring x={34} y={732} upright size={40} />
      <Bucket x={40} y={866} />
      <path d="M2 867H512M524 867h20" />
    </Art>
  </div>
);
