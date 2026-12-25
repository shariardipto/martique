"use client";

/*
 * The factory: the rainbow falls into a funnel, runs through pipes, gets mixed by Bit, and drips out above the belts.
 * On computers it is one drawing, 1440 wide, that starts at the top of the page and reaches into the section below the hero.
 */

import { STROKE } from "@/components/brand/logo";
import { Art, CREAM, Face, Glove, INK, Limb, own, Pipe, PIPE, SAND, Shoe, type ArtProps } from "./kit";
import { Ribbon, type Point } from "./ribbon";

/* ---------- Parts ---------- */

/** Where a pipe runs over itself. The colour is a little longer than the outline, so no seam shows. */
const Over = ({ x, y, size = 34 }: { x: number; y: number; size?: number }) => (
  <g strokeLinecap="butt">
    <path d={`M${x} ${y - size / 2}v${size}`} strokeWidth={PIPE + 6} />
    <path d={`M${x} ${y - size / 2 - 2}v${size + 4}`} stroke={CREAM} strokeWidth={PIPE} />
  </g>
);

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

/** The machine that mixes the colours: four sliders, two dials, a lamp and a coil. Its feet are at 0, 0. */
const Mixer = () => (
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
    {/* the coil on top */}
    <path d="M-6-124v-13q0-9 9-9t9 9v13M44-124v-13q0-9 9-9t9 9v13" fill={CREAM} />
    <path d="M3-146c0-18 18-22 20-9 1 10-13 10-12-1 2-16 34-16 36 0 1 11-13 11-12 1 2-13 18-9 18 9" />
    {/* the lamp */}
    <path d="M-62-140v-12a12 12 0 0 1 24 0v12z" fill="url(#yellow)" style={{ animation: "lamp 1.6s ease-in-out infinite" }} />
    <path d="M-55-152q1-6 6-7" stroke="#fff" />
    <rect x={-67} y={-141} width={34} height={7} rx={3} fill="url(#steel)" />
    <path d="M-60-134v10h20v-10" fill="url(#steel)" />
    {/* the box */}
    <rect x={-76} y={-124} width={152} height={88} rx={6} fill="url(#steel)" />
    <rect x={-63} y={-111} width={88} height={62} rx={7} fill={INK} />
    {["#8f8bc8", "#f191b3", "#ff8455", "#ffc65c"].map((color, i) => (
      <g key={color}>
        <path d={`M${-49 + i * 20}-101v42`} stroke="#5b5659" strokeWidth={4} />
        <rect x={-57 + i * 20} y={-84 + [8, -8, 2, -12][i]!} width={16} height={11} rx={4} fill={color} stroke="none" style={own(`slide 3.${i * 2}s ${-i * 0.7}s ease-in-out infinite`)} />
      </g>
    ))}
    <circle cx={50} cy={-97} r={13} fill="url(#cream)" />
    <circle cx={50} cy={-97} r={7} fill="url(#yellow)" />
    <circle cx={50} cy={-63} r={13} fill="url(#cream)" />
    <circle cx={50} cy={-63} r={7} fill="url(#pink)" />
    {/* the lever */}
    <path d="M-76-86l-16 8v24l16 8z" fill="url(#cream)" />
  </g>
);

/** Bit at work: one hand on the lever, one in the air. Its feet are at 0, 0. */
const Worker = () => (
  <g>
    <g style={own("pull 2.4s ease-in-out infinite", "100% 50%")}>
      <path d="M96-50L62-82" strokeWidth={9} />
      <path d="M96-50L62-82" stroke="#d3cabb" strokeWidth={3.5} />
      <circle cx={60} cy={-86} r={8} fill="url(#orange)" />
    </g>
    <Limb d="M-17-40V-10M19-40V-10" color="#8f8bc8" width={9} />
    <Shoe x={-18} y={0} color="url(#pink)" />
    <Shoe x={20} y={0} flip color="url(#pink)" />
    <Limb d="M-50-82q-26 4-29 34" color="#8f8bc8" />
    <Glove x={-80} y={-38} turn={190} />
    <path d="M-54-144q0-10 10-10H34l22 22v90q0 10-10 10H-44q-10 0-10-10z" fill="url(#violet)" />
    <path d="M-28-154h56v32q0 5-5 5h-46q-5 0-5-5z" fill="url(#steel)" />
    <rect x={8} y={-147} width={12} height={21} rx={3} fill={INK} />
    <path d="M-39-32V-92q0-7 7-7h66q7 0 7 7v60z" fill="url(#cream)" />
    <path d="M-46-138v24" stroke="#fff" strokeWidth={4} strokeOpacity={0.7} />
    <Face x={1} y={-72} size={0.84} mouth="smile" look={[3, 1]} />
    <Limb d="M50-70q22 14 14-10" color="#8f8bc8" />
    <Glove x={61} y={-90} turn={-14} />
  </g>
);

/** Tools that grow out of the bend like leaves. */
const Sprouts = () => (
  <g>
    <g transform="rotate(-54)">
      <g style={own("sway 5s ease-in-out infinite", "50% 100%")}>
        <path d="M-5 0L-7-84H7L5 0z" fill="url(#violet)" />
        <path d="M-9-84h18v-15H-9z" fill="url(#steel)" />
        <path d="M-9-99c-7-16 2-22 6-38 12 8 22 24 12 38z" fill="url(#pink)" />
      </g>
    </g>
    <g transform="rotate(4)">
      <g style={own("sway 6s -2s ease-in-out infinite", "50% 100%")}>
        <rect x={-11} y={-118} width={22} height={118} rx={3} fill="url(#green)" />
        <path d="M11-106H3M11-94h-5M11-82H3M11-70h-5M11-58H3M11-46h-5M11-34H3" strokeWidth={2.4} />
      </g>
    </g>
    <g transform="rotate(-25)">
      <g style={own("sway 5.5s -1s ease-in-out infinite", "50% 100%")}>
        <path d="M-10 0V-122L0-150l10 28V0z" fill="url(#cream)" />
        <path d="M-10 0V-122q5 6 10 0 5 6 10 0V0z" fill="url(#orange)" />
        <path d="M-3.5-140L0-150l3.5 10z" fill={INK} />
        <path d="M0-112V0" />
      </g>
    </g>
  </g>
);

/** A wheel that opens the pipe. */
const Valve = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-34} y={-17} width={68} height={34} fill="url(#steel)" />
    <Ring x={-38} y={0} size={46} />
    <Ring x={38} y={0} size={46} />
    <g style={own("spin 14s linear infinite")}>
      <path fillRule="evenodd" d="M0-36a36 36 0 1 0 .1 0zM0-27a27 27 0 1 1-.1 0z" fill="url(#yellow)" />
      <path d="M-3.5-27h7v17h-7zM-3.5 10h7v17h-7zM-27-3.5h17v7h-17zM10-3.5h17v7H10z" fill="url(#yellow)" />
      <circle r={11} fill="url(#yellow)" />
    </g>
  </g>
);

/** Rainbow paint that runs out of a tap at x, y. `caught`: something stands below it, so no drops fall. */
const Drips = ({ x, y, caught }: { x: number; y: number; caught?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    {(
      [
        ["#8f8bc8", -7.9, 58],
        ["#f191b3", -2.6, 104],
        ["#ff8455", 2.7, 76],
        ["#ffc65c", 8, 40],
      ] as const
    ).map(([color, at, long], i) => (
      <g key={color} style={own(`run 3.4s ${-i * 0.8}s ease-in-out infinite`, "50% 0%")}>
        <path d={`M${at - 4.2} -4V${long - 7}q-3 6-3 10a7.2 7.2 0 0 0 14.4 0q0-4-3-10V-4z`} fill={color} />
      </g>
    ))}
    {(
      [
        ["url(#pink)", -2, 0],
        ["url(#violet)", -10, 1.6],
      ] as const
    ).map(([color, at, wait]) => !caught && (
      <path key={color} d={`M${at} 118c-5 8-7 11-7 15a7 7 0 0 0 14 0c0-4-2-7-7-15z`} fill={color} style={{ animation: `drop 3.2s ${wait}s ease-in infinite both` }} />
    ))}
  </g>
);

/** The dispenser: a glass ball full of digital goods. The middle of the ball is at 0, 0. */
const Dispenser = () => (
  <g>
    <clipPath id="glass">
      <circle r={91} />
    </clipPath>
    {/* glass and what is in it */}
    <circle r={94} fill="#dfeaf2" />
    <g clipPath="url(#glass)">
      {(
        [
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
        ] as const
      ).map(([cx, cy, paint], i) => (
        <circle key={i} {...{ cx, cy }} r={20} fill={`url(#${paint})`} />
      ))}
      <g className="font-groovy" fill={INK} stroke="none" textAnchor="middle" fontSize={17}>
        <text x={-29} y={17}>
          Aa
        </text>
        <text x={31} y={52}>
          &amp;
        </text>
      </g>
      <path d="M-75-1l-4 7 4 7M-61-1l4 7-4 7M56 9l12 5-12 5zM-54-34h14v14h-14zM-54-29h14M-16 44h14M-16 50h14M-16 56h8" strokeWidth={2.6} />
      <g style={own("bob 3.4s ease-in-out infinite")}>
        <circle cx={26} cy={-36} r={20} fill="url(#pink)" />
        <path d="M26-27c-11-7-11-16-5-17q4 0 5 4 1-4 5-4c6 1 6 10-5 17z" fill="#fff" strokeWidth={2.6} />
      </g>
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
    <g style={own("peek 4s ease-in-out infinite", "50% 100%")}>
      <path d="M-15 226v-22h30v22z" fill="url(#yellow)" />
      <path d="M0 209v9M-4 215l4 4 4-4" />
    </g>
    <path d="M-88 226H88q6 0 6 6v8H-94v-8q0-6 6-6z" fill="url(#steel)" />
    {/* the crank */}
    <g style={own("crank 5s ease-in-out infinite", "0% 50%")}>
      <path d="M62 166h30v-24" strokeWidth={12} />
      <path d="M62 166h30v-24" stroke="#d3cabb" strokeWidth={6} />
      <circle cx={92} cy={134} r={11} fill="url(#yellow)" />
    </g>
    <circle cx={62} cy={166} r={9} fill="url(#steel)" />
  </g>
);

const Parcel = ({ x, y, size = 1, turn = 0 }: { x: number; y: number; size?: number; turn?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
    <path d="M-30-42h60V0h-60z" fill="url(#yellow)" />
    <path d="M-30-42h60l-7-11h-46z" fill="url(#cream)" />
    <path d="M-8-53H8v20l-4-3-4 3-4-3-4 3z" fill="url(#pink)" />
    <path d="M14-22v11M9-15l5 5 5-5" />
  </g>
);

const Gear = ({ x, y, size = 1, turn }: { x: number; y: number; size?: number; turn: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <g style={own(`spin ${turn} linear infinite`)}>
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
    <Belt from={[258, 1420, 28]} to={[354, 1376, 20]} />
    <Gear x={258} y={1420} size={0.86} turn="26s" />
    <circle cx={354} cy={1376} r={20} />
    <circle cx={354} cy={1376} r={9} fill={SAND} />
    <Belt from={[826, 1346, 33]} to={[926, 1394, 14]} />
    <circle cx={826} cy={1346} r={33} />
    <circle cx={826} cy={1346} r={21} fill={SAND} />
    <circle cx={926} cy={1394} r={14} />
    <circle cx={926} cy={1394} r={6} fill={SAND} />
    <Gear x={984} y={1696} size={0.84} turn="30s" />
    <Gear x={927} y={1741} size={0.55} turn="19s" />
    <g transform="translate(58 1650) rotate(24)">
      <path d="M-56-44H-9M9-44h47" fill="none" />
      <circle cx={-61} cy={-44} r={5} />
      <circle cx={61} cy={-44} r={5} />
      <path d="M-8-52H8v16H-8zM0-36l24 46-14 30h-20l-14-30zM-12 46h24v13h-24zM0-36V4" />
      <circle cy={11} r={8} fill={SAND} />
    </g>
    <g fill="none">
      <path d="M822 1096q-4 20 10 19t9-14-16 3 8 24M1086 1396l3 11 11 3-11 4-3 11-4-11-11-4 11-3zM470 1330l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
      <path d="M464 1692l-16 14 16 14M498 1692l16 14-16 14M486 1686l-10 40" />
    </g>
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

export const Factory = ({ className }: ArtProps) => (
  <Art box="0 0 1440 1800" className={className}>
    <defs>
      <clipPath id="field">
        <path d={FIELD} />
      </clipPath>
    </defs>
    <path d={FIELD} fill={SAND} stroke="none" />
    <Backdrop />
    <Ribbon id="sky-b" flip width={23} wait={0.35} shade={[900, 0, 1440, 200]} track={[[800, -140], [1075, 345, 92], [1245, -85, 84], [1560, 240]]} />

    {/* pipes that come out of the night */}
    <g clipPath="url(#field)">
      <Pipe d="M46 1040V1268a44 44 0 0 1-44 44H-30" />
      <Ring x={46} y={1186} upright />
      <Pipe d="M1166 860V946a38 38 0 0 0 38 38H1262a31 31 0 0 0 0-62 40 40 0 0 0-40 40V996a30 30 0 0 0 30 30H1470" />
      <Over x={1222} y={983} size={28} />
    </g>

    <Ribbon id="sky-a" flow={down} width={[50, 47, 44, 40, 37, 30, 25, 14, 7]} shade={[60, 300, 1100, 1000]} fade={[1120, 1130, 1190, 1140]} />

    {/* from the funnel to the gauge */}
    <Pipe d="M1294 1140H1314a35 35 0 0 0 0-70H1000a44 44 0 0 0-44 44V1190a44 44 0 0 1-44 44H742a44 44 0 0 1-44-44V1176" />
    <Bulge x={838} y={1234} />
    <Ring x={956} y={1150} upright />
    <Funnel x={1190} y={1140} />

    {/* the gauge and its chimney */}
    <Pipe d="M690 1124H676a32 32 0 0 0-32 32V1286a26 26 0 0 1-52 0v-4a24 24 0 0 0-24-24H500" />
    <path d="M686 1036v32h24v-22l-5-5 5-5z" fill="url(#steel)" />
    <rect x={679} y={1068} width={38} height={116} fill="url(#steel)" />
    <Ring x={698} y={1070} upright size={50} />
    <Ring x={698} y={1184} upright size={50} />
    <Gauge x={698} y={1124} />
    <Plume x={712} y={1016} size={1.24} />

    {/* the mixer, and down to the tap */}
    <g transform="translate(158 1292)">
      <Sprouts />
    </g>
    <Pipe d="M400 1258H186a44 44 0 0 0-44 44V1490a44 44 0 0 0 44 44H200M270 1534H292a34 34 0 0 1 34 34V1604" />
    <Bulge x={142} y={1398} upright />
    <g transform="translate(284 1246) scale(1.26)" strokeWidth={2.5}>
      <Worker />
    </g>
    <g transform="translate(486 1258)">
      <Mixer />
    </g>
    <Drips x={326} y={1606} caught />
    {/* The paint goes on to the machine that packs the featured products. */}
    <Pipe d="M326 1730v2a22 22 0 0 1-22 22H64a24 24 0 0 0-24 24V1806" />
    <Ring x={180} y={1754} size={36} />
    <g transform="translate(326 1674) scale(.6)" strokeWidth={5}>
      <Funnel x={0} y={0} turn={90} />
    </g>
    <Ring x={40} y={1802} upright size={40} />
    <Ring x={326} y={1604} upright size={36} />
    <Valve x={234} y={1534} />

    {/* the dispenser */}
    <Pipe d="M1470 1262H1302a44 44 0 0 0-44 44V1330" />
    <Bulge x={1376} y={1262} />
    <Parcel x={1128} y={1684} />
    <Parcel x={1118} y={1631} size={0.72} turn={-5} />
    <g transform="translate(1258 1444)">
      <Dispenser />
    </g>
    <Ring x={1258} y={1328} upright size={36} />
    <path d="M1072 1686H1406M1424 1686h18M1036 1686h16" />
  </Art>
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

/** The same factory for phones and tablets. */
export const SmallFactory = ({ className }: ArtProps) => (
  <Art box="0 0 534 790" className={className}>
    <path d="M-14 393C80 347 173 347 267 373S453 400 548 360V793H-14z" fill={SAND} stroke="none" />
    <g fill="#eee2cf" stroke="#d2c5b0">
      <Belt from={[190, 724, 28]} to={[282, 690, 18]} />
      <Gear x={190} y={724} size={0.86} turn="26s" />
      <circle cx={282} cy={690} r={18} />
      <circle cx={282} cy={690} r={8} fill={SAND} />
      <Gear x={472} y={716} size={0.9} turn="30s" />
      <Gear x={418} y={751} size={0.55} turn="19s" />
      <path d="M346 742l-14 12 14 12M374 742l14 12-14 12M364 736l-8 36" fill="none" />
    </g>
    <Ribbon id="sky-c" flow={downSmall} width={[27, 26, 25, 23, 19, 13, 6]} shade={[0, -130, 530, 400]} fade={[452, 350, 452, 400]} />
    <Pipe d="M452 496V576a44 44 0 0 1-44 44H300M240 620H78a44 44 0 0 0-44 44V690" />
    <g transform="translate(452 404) scale(.92)">
      <Funnel x={0} y={0} turn={90} />
    </g>
    <Gauge x={452} y={558} r={23} />
    <g transform="translate(122 608) scale(1.18)" strokeWidth={2.6}>
      <Worker />
    </g>
    <g transform="translate(316 620)">
      <Mixer />
    </g>
    <g transform="translate(34 690) scale(.84)">
      <Drips x={0} y={0} />
    </g>
    <Ring x={34} y={690} upright size={36} />
  </Art>
);
