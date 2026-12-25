import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * The drawing kit. Every picture on the site is flat: an even dark line, and a soft change of colour inside.
 * The colours are in <Paints />, which is once in every page, so a drawing only says fill="url(#pink)".
 */

export const INK = "var(--char)";
export const CREAM = "#fff8ec";
export const SAND = "#f6ebd8";

const paints: Record<string, [string, string]> = {
  pink: ["#fbbdd3", "#e25a87"],
  orange: ["#ffb07c", "#ff6a3f"],
  yellow: ["#ffe1a3", "#ffb640"],
  violet: ["#aaa6d6", "#5a57ab"],
  blue: ["#b3cfee", "#6490cb"],
  green: ["#cbdc5d", "#8aa833"],
  steel: ["#efe8db", "#cbc2b3"],
  slate: ["#6b7280", "#3d4350"],
  cream: ["#fffcf5", "#f5e7cf"],
  cocoa: ["#dba878", "#a86c42"],
  // Follows the colour of the page.
  pop: ["oklch(0.88 0.1 var(--h))", "oklch(0.76 0.155 var(--h))"],
};

export const Gradients = () =>
  Object.entries(paints).map(([id, [from, to]]) => (
    <linearGradient key={id} id={id} x1="0" y1="0" x2="0.35" y2="1">
      <stop stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  ));

/** Colours for all drawings. Not `display: none`, because browsers then ignore them. */
export const Paints = () => (
  <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
    <defs>
      <Gradients />
      <linearGradient id="funnel">
        <stop stopColor="#ffb233" />
        <stop offset="1" stopColor="#ffdf9d" />
      </linearGradient>
    </defs>
  </svg>
);

export interface ArtProps {
  className?: string;
  style?: CSSProperties;
}

/**
 * `moves`: the whole drawing slides, turns or grows by classes. It then gets a box around it that does the moving, because the graphics card can
 * move a box by itself, but not a drawing: that one would be drawn again for every step.
 */
export function Art({ box, line = 3, fit, moves, className, style, children }: ArtProps & { box: string; line?: number; fit?: string; moves?: boolean; children: ReactNode }) {
  const drawing = (
    <svg
      viewBox={box}
      preserveAspectRatio={fit}
      aria-hidden
      className={cn("pointer-events-none", fit ? "overflow-hidden" : "overflow-visible", moves ? "block size-full" : className)}
      style={moves ? undefined : style}
      fill="none"
      stroke={INK}
      strokeWidth={line}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
  if (!moves) return drawing;
  return (
    <span aria-hidden className={cn("pointer-events-none block", className)} style={style}>
      {drawing}
    </span>
  );
}

export type Ball = [x: number, y: number, r: number];

/** Balls that grow together into one shape with a single outline. */
export const Merged = ({ balls, fill, line = 3.5 }: { balls: Ball[]; fill: string; line?: number }) => (
  <>
    {balls.map(([cx, cy, r]) => (
      <circle key={`${cx} ${cy}`} {...{ cx, cy, r }} strokeWidth={line * 2} />
    ))}
    {balls.map(([cx, cy, r]) => (
      <circle key={`${cx} ${cy}`} {...{ cx, cy, r }} fill={fill} stroke="none" />
    ))}
  </>
);

/** Turns or moves around its own middle. */
export const own = (animation: string, origin = "center"): CSSProperties => ({ transformBox: "fill-box", transformOrigin: origin, animation });

export type Mouth = "smile" | "open" | "oh" | "sad";

/** Mouths, seen from the middle of the face. */
export const lips: Record<Mouth, ReactNode> = {
  smile: <path d="M-12 18q12 12 24 0" />,
  open: (
    <>
      <path d="M-13 17h26q-1 17-13 17t-13-17z" fill={INK} />
      <path d="M-6 30q6-6 12 0-6 5-12 0z" fill="#ff7d8f" stroke="none" />
    </>
  ),
  sad: <path d="M-10 25q10-10 20 0" />,
  oh: <ellipse cy={23} rx={5.5} ry={6.5} fill={INK} />,
};

export const Pupil = () => (
  <>
    <ellipse rx={5.4} ry={7.8} fill={INK} stroke="none" />
    <circle cx={1.8} cy={-3.4} r={2} fill="#fff" stroke="none" />
  </>
);

export interface FaceLook {
  /** Where the eyes look. `null`: there are no pupils, because they are a picture of their own. */
  look?: [number, number] | null;
  /** `null`: no mouth. */
  mouth?: Mouth | null;
}

export const Face = ({ x, y, size = 1, look = [2, 1], mouth = "smile" }: FaceLook & { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <g className="blink">
      {[-13, 13].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} rx={9.5} ry={12.5} fill="#fff" />
          {look && (
            <g style={{ transform: `translate(${cx + look[0]}px, ${look[1]}px)`, transition: "transform 250ms" }}>
              <Pupil />
            </g>
          )}
        </g>
      ))}
    </g>
    <path d="M-22-19q6-6 13-3M9-22q7-3 13 3" />
    <ellipse cx={-29} cy={15} rx={6} ry={4} fill="#ff7d8f" fillOpacity={0.65} stroke="none" />
    <ellipse cx={29} cy={15} rx={6} ry={4} fill="#ff7d8f" fillOpacity={0.65} stroke="none" />
    {mouth && lips[mouth]}
  </g>
);

/** An arm or a leg: one colour with a line on both sides. */
export const Limb = ({ d, color = "#ff8a57", width = 9 }: { d: string; color?: string; width?: number }) => (
  <>
    <path d={d} strokeWidth={width + 6} />
    <path d={d} stroke={color} strokeWidth={width} />
  </>
);

/** A bendy arm made of rings. */
export const Hose = ({ d, width = 15, color = CREAM }: { d: string; width?: number; color?: string }) => (
  <g strokeLinecap="butt">
    <path d={d} strokeWidth={width + 6} />
    <path d={d} stroke={color} strokeWidth={width} />
    <path d={d} strokeWidth={width} strokeDasharray="2.6 10" />
  </g>
);

export const Claw = ({ x, y, turn = 0, color = "url(#violet)" }: { x: number; y: number; turn?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d="M2-9q14-14 30-6l-6 9q-8-3-13 3zM2 9q14 14 30 6l-6-9q-8 3-13-3z" fill={CREAM} />
    <circle r={11} fill={color} />
    <circle r={4} fill={CREAM} />
  </g>
);

export const Glove = ({ x, y, turn = 0, flip }: { x: number; y: number; turn?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-10 6q-5-14 2-22 5-5 9 0 5-6 10 0 7 0 6 9 1 10-6 15-10 7-21-2z" fill={CREAM} />
    <path d="M1-16v7M11-16v7" strokeWidth={2.4} />
    <path d="M-10 6q-9-3-8-10 3-5 9 0" fill={CREAM} />
  </g>
);

export const Shoe = ({ x, y, flip, color = "url(#orange)" }: { x: number; y: number; flip?: boolean; color?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} d="M-9-9H9V7h-30q-3-13 12-16z" fill={color} />
);

/** The lower side of hanging grass, drawn from right to left. Every piece is [wide, deep]. */
export const drips = (pieces: [wide: number, deep: number][]) =>
  pieces.map(([wide, deep]) => `q${-wide * 0.08} ${deep} ${-wide / 2} ${deep} ${-wide * 0.42} 0 ${-wide / 2} ${-deep}`).join("");

/** A tuft of grass. */
export const Grass = ({ x, y, color = "url(#green)" }: { x: number; y: number; color?: string }) => (
  <path transform={`translate(${x} ${y})`} d="M-17 5q-1-14-9-22 13 3 17 14 0-16 7-27 8 12 7 27 5-11 17-14-8 9-8 22z" fill={color} />
);

/** Width of a pipe without its outline. */
export const PIPE = 20;

/** A slim pipe. */
export const Pipe = ({ d, width = PIPE, color = CREAM }: { d: string; width?: number; color?: string }) => (
  <g strokeLinecap="butt">
    <path d={d} strokeWidth={width + 6} />
    <path d={d} stroke={color} strokeWidth={width} />
  </g>
);

/** Steam: a string of balls that grow and fade. */
export const Steam = ({ x, y, size = 1, color = "#fff" }: { x: number; y: number; size?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    {[0, 1.2].map((wait) => (
      <path
        key={wait}
        style={own(`puff 3.2s ${-wait * 1.33}s ease-out infinite both`)}
        fill={color}
        d="M-4 2q-15 1-14-12 1-11 13-10 3-14 17-12 12 2 13 13 14-1 14 11 0 11-14 11z"
      />
    ))}
  </g>
);

/** `still` is for stars whose whole picture twinkles, which is lighter work than one that twinkles inside a drawing. */
export const Star = ({ x, y, r = 12, color = SAND, wait = 0, still }: { x: number; y: number; r?: number; color?: string; wait?: number; still?: boolean }) => (
  <path
    d={`M${x} ${y - r}q${r * 0.14} ${r * 0.86} ${r} ${r}q${-r * 0.86} ${r * 0.14} ${-r} ${r}q${-r * 0.14} ${-r * 0.86} ${-r} ${-r}q${r * 0.86} ${-r * 0.14} ${r} ${-r}z`}
    fill={color}
    stroke="none"
    style={still ? undefined : own(`twinkle 4.5s ${-wait}s ease-in-out infinite`)}
  />
);
