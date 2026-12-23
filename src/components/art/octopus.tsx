import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, CREAM, INK, type ArtProps } from "./kit";

/*
 * The octopus of the sea scene. It holds one shopping bag in every arm.
 * The drawing is 1280 wide, with the head in the middle. A bag hangs on `x`/`y`, the lowest point of the curl of its arm.
 */

type Point = readonly [x: number, y: number];

interface Slot {
  x: number;
  y: number;
  /** Width of the bag. */
  w: number;
  /** The side where the arm comes down. The curl goes to the other side. */
  side: 1 | -1;
  /** The way of the arm from the head to its curl. */
  way: Point[];
}

const left: Slot[] = [
  { x: 200, y: 92, w: 286, side: -1, way: [[566, 170], [486, 176], [420, 128], [368, 38], [294, -18], [220, -10], [184, 38]] },
  { x: 95, y: 508, w: 190, side: -1, way: [[560, 184], [476, 216], [414, 296], [356, 396], [266, 446], [156, 428], [88, 432], [74, 468]] },
  { x: 315, y: 548, w: 190, side: -1, way: [[572, 196], [504, 240], [448, 312], [442, 402], [398, 466], [326, 472], [296, 506]] },
];

const mirrored = ({ x, y, w, way }: Slot): Slot => ({ x: 1280 - x, y, w, side: 1, way: way.map(([px, py]) => [1280 - px, py]) });

/** In order of rank: the first one in the middle, two big ones beside it, and five small ones below. */
export const slots: Slot[] = [
  { x: 640, y: 288, w: 330, side: -1, way: [[600, 170], [606, 215], [616, 248]] },
  left[0]!,
  mirrored(left[0]!),
  left[1]!,
  left[2]!,
  { x: 640, y: 682, w: 190, side: 1, way: [[700, 190], [730, 330], [700, 500], [676, 606], [662, 642]] },
  mirrored(left[2]!),
  mirrored(left[1]!),
];

/** The end of an arm: down on one side of `x`, and up on the other. */
const curl = ({ x, y, side }: Pick<Slot, "x" | "y" | "side">): Point[] => [
  [x + side * 17, y - 22],
  [x, y],
  [x - side * 21, y - 20],
  [x - side * 13, y - 43],
];

const tenth = (value: number) => Math.round(value * 10) / 10;

/** A smooth line through some points, in small steps from `pen`, which keeps the page light. `pen` moves along. */
function smooth(line: Point[], pen: { x: number; y: number }) {
  const bends = line.slice(1, -1).map((bend, i) => {
    const next = line[i + 2]!;
    const end = i === line.length - 3 ? next : [(bend[0] + next[0]) / 2, (bend[1] + next[1]) / 2];
    const [cx, cy, x, y] = [bend[0] - pen.x, bend[1] - pen.y, end[0]! - pen.x, end[1]! - pen.y].map(tenth) as [number, number, number, number];
    pen.x = tenth(pen.x + x);
    pen.y = tenth(pen.y + y);
    return `${cx} ${cy} ${x} ${y}`;
  });
  return `q${bends.join(" ")}`.replaceAll(" -", "-");
}

/** An arm along some points. It gets thinner, and has suckers on the inside. Only simple sums, so server and browser get the same drawing. */
function arm(points: Point[], side: number, thick: number, thin = 6.5) {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))]!;
  const line: Point[] = [];
  for (let i = 0; i < points.length - 1; i++)
    for (let s = i ? 1 : 0; s <= 4; s++) {
      const t = s / 4;
      const curve = (k: 0 | 1) => {
        const [a, b, c, d] = [at(i - 1)[k], at(i)[k], at(i + 1)[k], at(i + 2)[k]];
        return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      };
      line.push([curve(0), curve(1)]);
    }
  const steps = line.map((p, i) => (i ? Math.sqrt((p[0] - line[i - 1]![0]) ** 2 + (p[1] - line[i - 1]![1]) ** 2) : 0));
  const whole = steps.reduce((sum, step) => sum + step, 0);
  let gone = 0;
  const parts = line.map((p, i) => {
    gone += steps[i]!;
    const [a, b] = [line[Math.max(0, i - 1)]!, line[Math.min(line.length - 1, i + 1)]!];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const long = Math.sqrt(dx * dx + dy * dy) || 1;
    return { p, gone, half: thick + (thin - thick) * (gone / whole), n: [(-dy / long) * side, (dx / long) * side] as Point };
  });
  /** All around the arm, between two distances from its middle. */
  const around = (from: (half: number) => number, to: (half: number) => number, tip: string) => {
    const edge = (off: (half: number) => number) => parts.map(({ p, n, half }): Point => [tenth(p[0] + n[0] * off(half)), tenth(p[1] + n[1] * off(half))]);
    const [there, back] = [edge(from), edge(to).reverse()];
    const pen = { x: there[0]![0], y: there[0]![1] };
    const first = `M${pen.x} ${pen.y}${smooth(there, pen)}`;
    [pen.x, pen.y] = back[0]!;
    return `${first}${tip}${pen.x} ${pen.y}${smooth(back, pen)}`;
  };
  let next = 0;
  let suckers = "";
  for (const { p, n, half, gone: here } of parts) {
    if (here < next) continue;
    const r = tenth(half * 0.32);
    suckers += `M${tenth(p[0] + n[0] * half * 0.58)} ${tenth(p[1] + n[1] * half * 0.58 - r)}a${r} ${r} 0 1 0 .1 0z`;
    next = here + half * 1.45;
  }
  return {
    outline: around((half) => -half, (half) => half, `A${thin} ${thin} 0 0 ${side > 0 ? 1 : 0} `),
    // Stops where the dark line begins.
    belly: around((half) => half * 0.12, (half) => half - 1.4, "L"),
    suckers,
  };
}

type Shape = ReturnType<typeof arm>;

const arms = slots.map((slot, rank) => arm([...slot.way, ...curl(slot)], slot.side, rank ? 26 : 19));

/** Rows below the head on small screens. Two long arms hold them from both sides. */
export const ROWS = { top: 668, pitch: 100, wide: 334 };
const cheer = [-1, 1].map((side) => arm([[90, 150], [152, 146], [170, 84], [164, 30], [180, 0], [170, -22], [152, -14]].map(([x, y]) => [640 + side * x!, y!] as const), -side, 20, 6));
const long = (rows: number) =>
  [-1, 1].map((side) => {
    const way = [[70, 186], [140, 226], [182, 320], [184, 470], [180, 600]];
    for (let i = 0; i < rows; i++) way.push([165, ROWS.top + i * ROWS.pitch + 42], [186, ROWS.top + i * ROWS.pitch + 92]);
    const end = ROWS.top + rows * ROWS.pitch;
    way.push([184, end + 14], [164, end + 36], [138, end + 24], [142, end]);
    return arm(way.map(([x, y]) => [640 + side * x!, y!] as const), side, 23, 6);
  });

const Arm = ({ shape: { outline, belly, suckers }, skin }: { shape: Shape; skin: string }) => (
  <g>
    <path d={outline} fill={skin} />
    <path d={belly} fill="oklch(0.94 0.05 var(--h))" stroke="none" />
    <path d={suckers} fill="oklch(0.82 0.11 var(--h))" strokeWidth={1.8} />
  </g>
);

/** Half of the handle of a bag. One half goes behind the arm, the other one in front of it. */
export const Handle = ({ w, side }: { w: number; side: number }) => {
  const wide = side * Math.round(w * 0.17);
  const d = `M0 0Q${wide} 0 ${wide} 46`;
  return (
    <>
      <path d={d} strokeWidth={11} strokeLinecap="butt" />
      <path d={d} strokeWidth={5} stroke={CREAM} />
    </>
  );
};

const Skin = ({ id, deep }: { id: string; deep: number }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2={deep}>
    <stop stopColor="oklch(0.87 0.11 var(--h))" />
    <stop offset={260 / deep} stopColor="oklch(0.72 0.165 var(--h))" />
    <stop offset="1" stopColor="oklch(0.72 0.165 var(--h))" />
  </linearGradient>
);

interface OctopusProps extends ArtProps {
  /** Rank of the bag that swings. */
  on: number;
}

/** With an arm for every bag. Arms without a bag are just curled up. The colour is that of `--h`. */
export const Octopus = ({ on, bags, ...props }: OctopusProps & { bags: number }) => (
  <Art box="0 0 1280 900" {...props}>
    <Skin id="skin" deep={700} />
    {slots.slice(0, bags).map((slot, rank) => (
      <g key={rank} transform={`translate(${slot.x} ${slot.y - 13})`}>
        <g className={cn(rank === on && "dangle")}>
          <Handle w={slot.w} side={slot.side} />
        </g>
      </g>
    ))}
    {[5, 3, 7, 4, 6, 1, 2, 0].map((rank) => (
      <Arm key={rank} shape={arms[rank]!} skin="url(#skin)" />
    ))}
  </Art>
);

/** For small screens: one arm for the first bag, and two long ones for the rows below it. */
export const TallOctopus = ({ on, rows, ...props }: OctopusProps & { rows: number }) => (
  <Art box={`445 0 390 ${ROWS.top + rows * ROWS.pitch}`} {...props}>
    <Skin id="skin-tall" deep={600} />
    <g transform={`translate(640 ${slots[0]!.y - 13})`}>
      <g className={cn(on === 0 && "dangle")}>
        <Handle w={330} side={-1} />
      </g>
    </g>
    {[...cheer, ...(rows ? long(rows) : []), arms[0]!].map((shape, i) => (
      <Arm key={i} shape={shape} skin="url(#skin-tall)" />
    ))}
  </Art>
);

/** Where the head is in the drawing. */
export const HEAD = { left: 480, top: -112, width: 320, height: 346 };

/** The head breathes. It is a picture of its own, so the browser moves it without drawing everything again. `look` moves the eyes, and with every other `on` it blinks. */
export const OctopusHead = ({ look, on, className, style }: ArtProps & { look: Point; on: number }) => (
  <Art box={`${HEAD.left} ${HEAD.top} ${HEAD.width} ${HEAD.height}`} className={cn("origin-bottom animate-[octo_5s_ease-in-out_infinite]", className)} style={style}>
    <Skin id="skin-head" deep={700} />
    <path d="M552 214C514 190 526 160 508 130 474 82 484 10 534-26 566-46 602-52 640-52s74 6 106 26c50 36 60 108 26 156-18 30-6 60-44 84q-40 18-88 18t-88-18z" fill="url(#skin-head)" />
    <path d="M518 60q0-42 32-66M516 88v.1" stroke="#fff" strokeWidth={12} />
    <g fill="oklch(0.62 0.17 var(--h))" stroke="none">
      <ellipse cx={742} cy={10} rx={15} ry={10} transform="rotate(48 742 10)" />
      <ellipse cx={765} cy={46} rx={8} ry={9} />
      <ellipse cx={714} cy={-14} rx={8} ry={5} transform="rotate(20 714 -14)" />
    </g>
    <g className={on % 2 ? "wink-odd" : "wink-even"}>
      {[-40, 40].map((x) => (
        <g key={x} transform={`translate(${640 + x} 92)`}>
          <ellipse rx={33} ry={40} fill="#fff" />
          <g style={{ transform: `translate(${look[0]}px, ${look[1]}px)`, transition: "transform 420ms cubic-bezier(0.3, 1.4, 0.5, 1)" }}>
            <ellipse rx={18} ry={23} fill={INK} stroke="none" />
            <circle cx={6} cy={-9} r={6.500} fill="#fff" stroke="none" />
          </g>
        </g>
      ))}
    </g>
    <path d="M568 38q14-16 34-11M678 27q20-5 34 11" strokeWidth={4} />
    <g fill="#ff7d8f" fillOpacity={0.75} stroke="none">
      <ellipse cx={556} cy={152} rx={16} ry={10} />
      <ellipse cx={724} cy={152} rx={16} ry={10} />
    </g>
    <path d="M608 154q32 6 64 0-2 40-32 40t-32-40z" fill={INK} />
    <path d="M621 184q19-15 38 0-19 18-38 0z" fill="#ff7d8f" stroke="none" />
    <Boater />
  </Art>
);

/** The straw hat of a market seller. */
const Boater = () => (
  <g transform="translate(-8 -30) rotate(-10 610 -8)">
    <ellipse cx={610} cy={-8} rx={88} ry={16} fill="url(#yellow)" />
    <path d="M560-12v-42q0-9 50-9t50 9v42q-50 12-100 0z" fill="url(#yellow)" />
    <path d="M560-34q50 12 100 0v22q-50 12-100 0z" fill="url(#pink)" />
    <path d="M576-51q14 4 28 4M624-47q14 0 22-3" strokeWidth={2.400} />
  </g>
);

/* ---------- Around it ---------- */

/** Light that falls into the sea. */
export const Rays = ({ className }: ArtProps) => (
  <svg viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden className={cn("pointer-events-none", className)}>
    <linearGradient id="ray" x2="0" y2="1">
      <stop stopColor="#fff" stopOpacity={0} />
      <stop offset="0.16" stopColor="#fff" stopOpacity={0.18} />
      <stop offset="1" stopColor="#fff" stopOpacity={0} />
    </linearGradient>
    <path d="M150 0h130L60 820H-160zM430 0h70L360 640H250zM930 0h110l210 760h-190zM1210 0h60l210 620h-120z" fill="url(#ray)" />
  </svg>
);

const Layer = ({ color, line, children }: { color: string; line: string; children: ReactNode }) => (
  <g fill={color} stroke={line} strokeWidth={2.500}>
    {children}
  </g>
);

/** Rocks, corals and sea plants far away. Only shades of the water. */
export const Reef = (props: ArtProps) => (
  <Art box="0 0 1440 520" {...props}>
    <Layer color="#4c7a95" line="#41697f">
      <path d="M-10 520V250q40-60 96-44 20-70 92-60 60 10 62 80 58-14 82 36 30 60 8 118-18 50 30 140z" />
      <path d="M120 520V400q-4-76 52-78 58 4 54 80v118z" fill="#5684a0" />
      <path d="M1450 520V210q-60-40-110 8-30-60-92-34-50 26-40 84-60 0-74 58-10 50 20 90 24 40-20 104z" />
      <path d="M1236 226q24 20 14 54M1330 224q-22 30-6 64M88 212q26 18 24 50M236 232q-24 14-22 44" />
    </Layer>
    <Layer color="#426c86" line="#38596f">
      <path d="M40 520q-22-90 6-150 22-52-4-108 56 40 40 118-18 66 8 140zM98 520q-14-60 12-104 20-40 6-78 44 38 28 92-14 46 0 90z" />
      {[300, 1090].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M0 520V424h36v96zM66 520v-74h32v74zM34 520V380h38v140z" />
          <path d="M0 424a18 7 0 1 0 36 0 18 7 0 1 0-36 0zM34 380a19 7 0 1 0 38 0 19 7 0 1 0-38 0zM66 446a16 6 0 1 0 32 0 16 6 0 1 0-32 0z" fill="#38596f" />
        </g>
      ))}
      <path d="M1372 520q-24-96 8-170 20-50-2-104 60 44 42 120-22 70 8 154zM1312 520q-16-62 8-110 16-38 2-74 44 34 30 86-16 46 0 98z" />
      <path d="M-10 520v-62q80-40 190-10 120 34 220 14 60-10 120 58zM1450 520v-80q-90-34-190 0-110 36-220 14-70-8-130 66z" />
    </Layer>
  </Art>
);
