import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, CREAM, INK, Limb, type ArtProps } from "./kit";

/* A night sky with hot-air balloons. A balloon fires its burner when it is its turn (`on:`, see features/home/turns.tsx). */

const BOX = "0 0 300 470";
/** Ropes hang in front of the dark sky, so they are light. */
const ROPE = "#d9c7a3";

const looks = [
  { paint: "pink", stripe: "#f6c3d6", skin: "#8fb2dd", cap: "orange" },
  { paint: "yellow", stripe: "#ffe9bd", skin: "#ff9a68", cap: "violet" },
  { paint: "violet", stripe: "#c9c6ea", skin: "#ffc85c", cap: "pink" },
  { paint: "orange", stripe: "#ffc9a6", skin: "#a19ed8", cap: "green" },
  { paint: "green", stripe: "#e2ec9b", skin: "#eca3bd", cap: "blue" },
  { paint: "blue", stripe: "#c5d9f0", skin: "#ffb07c", cap: "yellow" },
];

const SHAPE = "M150 4C58 4 4 68 4 146 4 216 66 258 106 306H194C234 258 296 216 296 146 296 68 242 4 150 4z";

/** Part of a balloon that moves, as a picture of its own: see art/stands.tsx. */
const Part = ({ x, y, className, children }: ArtProps & { x: number; y: number; children: ReactNode }) => (
  <Art box={BOX} className={cn("absolute inset-0 w-full transition duration-500", className)} style={{ transformOrigin: `${x / 3}% ${y / 4.7}%` }}>
    {children}
  </Art>
);

/** A balloon with a pilot. The light part in the middle has room for words: from 56 to 244 across, and 50 to 256 down. */
export function Balloon({ look, face, id, className }: ArtProps & { look: number; face?: string | null; id: string }) {
  const { paint, stripe, skin, cap } = looks[look % looks.length]!;
  return (
    <div aria-hidden className={cn("relative", className)}>
      <Part x={150} y={150} className="scale-95 opacity-0 on:scale-100 on:opacity-100">
        <path d={SHAPE} stroke="#ffc85c" strokeWidth={52} strokeOpacity={0.1} />
        <path d={SHAPE} stroke="#ffc85c" strokeWidth={24} strokeOpacity={0.16} />
      </Part>
      <Art box={BOX} className="relative block w-full">
        <path d="M106 316L103 412M194 316L197 412" stroke={ROPE} />
        <path d="M105 350h90" stroke={ROPE} strokeWidth={5} />
        <path d="M138 342h24v14h-24z" fill="url(#steel)" />
        <path d={SHAPE} fill={`url(#${paint})`} />
        <path d="M150 4C84 14 26 72 26 148 26 216 80 262 113 306H187C220 262 274 216 274 148 274 72 216 14 150 4z" fill={stripe} strokeWidth={2.5} />
        <path d="M150 4C102 24 47 80 47 150 47 214 94 262 121 306H179C206 262 253 214 253 150 253 80 198 24 150 4z" fill="#fffaf0" strokeWidth={2.5} />
        <path d="M106 13Q126 4 150 4t44 9q-10 17-44 17t-44-17z" fill={`url(#${paint})`} />
        <path d="M17 132q3-40 26-68" stroke="#fff" strokeWidth={6} />
        <path d="M101 300h98l-7 19h-84z" fill={`url(#${paint})`} />
        {face ? (
          <>
            <clipPath id={`pilot-${id}`}>
              <circle cx={150} cy={388} r={27} />
            </clipPath>
            <image href={face} x={123} y={361} width={54} height={54} preserveAspectRatio="xMidYMid slice" clipPath={`url(#pilot-${id})`} />
            <circle cx={150} cy={388} r={27} />
          </>
        ) : (
          <>
            <circle cx={150} cy={390} r={26} fill={skin} />
            <path d="M141 393v3M159 393v3" strokeWidth={6} />
            <path d="M145 402q5 4 10 0" strokeWidth={2.5} />
            <path d="M121 390a29 29 0 0 1 58 0v12q-9 4-9-6 0-12-6-14h-28q-6 2-6 14 0 10-9 6z" fill={`url(#${cap})`} />
            <path d="M122 376h56" strokeWidth={6} />
            <circle cx={139} cy={375} r={8.5} fill="#dff0f8" />
            <circle cx={161} cy={375} r={8.5} fill="#dff0f8" />
          </>
        )}
        <path d="M100 412h100l-8 46q-1 8-9 8h-66q-8 0-9-8z" fill="#e9b878" />
        <path d="M104 431h92M107 449h86M124 418l5 47M150 418v47M176 418l-5 47" strokeWidth={2} strokeOpacity={0.45} />
        <rect x={93} y={406} width={114} height={14} rx={7} fill="#f3cd97" />
      </Art>
      {/* The envelope is a little darker until the burner lights it up. */}
      <Part x={150} y={150} className="opacity-100 on:opacity-0">
        <path d={SHAPE} fill={INK} fillOpacity={0.08} stroke="none" />
      </Part>
      <Part x={150} y={342} className="scale-50 opacity-0 on:scale-100 on:opacity-100">
        <path d="M150 304q19 19 12 34-4 8-12 8t-12-8q-7-15 12-34z" fill="url(#orange)" />
        <path d="M150 322q8 9 5 17-5 8-10 0-3-8 5-17z" fill="url(#yellow)" stroke="none" />
      </Part>
      <Part x={178} y={410} className="rotate-70 on:rotate-0">
        <Limb d="M178 410q22-4 28-30" color={face ? CREAM : skin} width={9} />
        <circle cx={207} cy={375} r={9.5} fill={CREAM} />
      </Part>
    </div>
  );
}

export const DUSK = "#5b5658";

/** The moon is asleep already. */
export const SleepyMoon = (props: ArtProps) => (
  <Art box="0 0 240 210" {...props}>
    <g stroke={DUSK}>
      <circle cx={110} cy={118} r={82} fill="#484345" />
      <circle cx={62} cy={150} r={12} fill="#3f3b3d" />
      <circle cx={150} cy={176} r={8} fill="#3f3b3d" />
      <path d="M70 116q11 9 22 0M124 116q11 9 22 0M100 146q8 7 16 0" strokeWidth={4} stroke="#8a8486" />
      <path d="M34 88Q60 8 132 20q58 12 82 74-34-12-52-14 14 10 22 26Q112 60 34 88z" fill="#514b52" />
      <path d="M30 96Q104 58 190 112" strokeWidth={17} />
      <path d="M30 96Q104 58 190 112" strokeWidth={11} stroke="#6a6467" />
      <circle cx={214} cy={98} r={13} fill="#6a6467" />
    </g>
  </Art>
);

/** A dark cloud with a flat floor. */
export const NightCloud = (props: ArtProps) => (
  <Art box="0 0 420 130" {...props}>
    <g stroke={DUSK}>
      <path d="M4 126q10-34 58-30 4-40 50-36 22-54 84-54t82 52q50-6 58 34 62-6 80 34z" fill="#3b3739" />
      <path d="M96 126q8-26 46-22 12-34 54-34t54 34q38-4 46 22z" fill="#454143" />
    </g>
  </Art>
);
