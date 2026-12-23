"use client";

/* The rainbow, in two kinds. A track is made of straight lines and true circles. A flow is a free curve that can get wider and thinner. */

/** A place where the rainbow turns: x, y, and the radius of the bend. The first and the last one are its ends. */
export type Corner = [x: number, y: number, radius?: number];

const near = (value: number) => Math.round(value * 10) / 10;

/** The outline `by` to the right of the middle line. Each bend is a piece of a circle around the same centre. */
function edge(corners: Corner[], by: number) {
  const towards = (a: Corner, b: Corner): [number, number] => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  };
  return corners
    .map((corner, i) => {
      const [x, y, r = 0] = corner;
      const from = i > 0 ? towards(corners[i - 1]!, corner) : undefined;
      const to = i < corners.length - 1 ? towards(corner, corners[i + 1]!) : undefined;
      const beside = ([dx, dy]: [number, number], along: number) => `${near(x + dx * along - dy * by)} ${near(y + dy * along + dx * by)}`;
      if (!from) return `M${beside(to!, 0)}`;
      if (!to) return `L${beside(from, 0)}`;
      const right = from[0] * to[1] - from[1] * to[0] > 0;
      const same = from[0] * to[0] + from[1] * to[1];
      const cut = r * Math.sqrt((1 - same) / (1 + same));
      const radius = near(right ? r - by : r + by);
      return `L${beside(from, -cut)}A${radius} ${radius} 0 0 ${right ? 1 : 0} ${beside(to, cut)}`;
    })
    .join("");
}

export type Point = [number, number];

/** The outline of a flow, `share` bands to the right of its middle. `flow` is a curve as in SVG: a start, then three points for every piece. */
function shore(flow: Point[], widths: number[], share: number) {
  const steps = 9;
  const line: Point[] = [];
  for (let piece = 0; piece * 3 + 3 < flow.length; piece++) {
    const [a, b, c, d] = flow.slice(piece * 3, piece * 3 + 4) as [Point, Point, Point, Point];
    for (let k = piece ? 1 : 0; k <= steps; k++) {
      const t = k / steps;
      const s = 1 - t;
      const at = (n: 0 | 1) => s * s * s * a[n] + 3 * s * s * t * b[n] + 3 * s * t * t * c[n] + t * t * t * d[n];
      const go = (n: 0 | 1) => s * s * (b[n] - a[n]) + 2 * s * t * (c[n] - b[n]) + t * t * (d[n] - c[n]);
      const length = Math.hypot(go(0), go(1)) || 1;
      const by = share * (widths[piece]! + (widths[piece + 1]! - widths[piece]!) * t);
      line.push([near(at(0) - (go(1) / length) * by), near(at(1) + (go(0) / length) * by)]);
    }
  }
  return line;
}

/** Points as one smooth line, written short: every number counts from the point before it. */
function smooth(p: Point[]) {
  const far = p.slice(1).map(([x, y], i) => Math.hypot(x - p[i]![0], y - p[i]![1]) || 1);
  /** Which way the line goes at a point: between the pieces on both sides, the nearer one counts more. */
  const way = (i: number, n: 0 | 1) => {
    const before = i ? (p[i]![n] - p[i - 1]![n]) / far[i - 1]! : null;
    const after = far[i] ? (p[i + 1]![n] - p[i]![n]) / far[i]! : null;
    return before === null || after === null ? (after ?? before)! : (before * far[i]! + after * far[i - 1]!) / (far[i - 1]! + far[i]!);
  };
  const pieces = far.map((length, i) => {
    const [x, y] = [p[i + 1]![0] - p[i]![0], p[i + 1]![1] - p[i]![1]];
    const third = length / 3;
    return `c${[way(i, 0) * third, way(i, 1) * third, x - way(i + 1, 0) * third, y - way(i + 1, 1) * third, x, y].map(near).join(" ")}`;
  });
  return `M${p[0]!.join(" ")}${pieces.join("")}`;
}

/** Four bands around the hue of the page. At the shop's own hue: violet, pink, orange and yellow. */
const bands: [turn: number, from: [number, number], to: [number, number]][] = [
  [-122, [0.41, 0.16], [0.7, 0.095]],
  [-40, [0.61, 0.19], [0.85, 0.085]],
  [-8, [0.69, 0.2], [0.8, 0.125]],
  [34, [0.81, 0.155], [0.93, 0.07]],
];

interface RibbonProps {
  id: string;
  /** Straight lines and round bends. Every bend needs a radius of more than two bands. */
  track?: Corner[];
  /** Or a free curve. */
  flow?: Point[];
  /** Width of one band. For a flow: at its start and after every piece. */
  width: number | number[];
  /** Where the colours go from deep to pale: x1, y1, x2, y2. */
  shade: [number, number, number, number];
  /** Wait before it is drawn, in seconds. */
  wait?: number;
  flip?: boolean;
  /** Where it disappears: from clear at x1, y1 to gone at x2, y2. */
  fade?: [number, number, number, number];
}

export function Ribbon({ id, track = [], flow, width, shade, wait = 0, flip, fade }: RibbonProps) {
  const widths = [width].flat();
  const share = (i: number) => (i - bands.length / 2) * (flip ? -1 : 1);
  const line = (at: number, back?: boolean) => {
    if (!flow) return back ? edge([...track].reverse(), -at * widths[0]!) : edge(track, at * widths[0]!);
    const points = shore(flow, widths, at);
    return smooth(back ? points.reverse() : points);
  };
  const [x1, y1, x2, y2] = shade;
  return (
    <g strokeWidth={3}>
      <defs>
        {bands.map(([turn, from, to], i) => (
          <linearGradient key={turn} id={`${id}${i}`} gradientUnits="userSpaceOnUse" {...{ x1, y1, x2, y2 }}>
            <stop style={{ stopColor: `oklch(${from[0]} ${from[1]} calc(var(--h) + ${turn}))` }} />
            <stop offset="1" style={{ stopColor: `oklch(${to[0]} ${to[1]} calc(var(--h) + ${turn}))` }} />
          </linearGradient>
        ))}
        {fade && (
          <linearGradient id={`${id}f`} gradientUnits="userSpaceOnUse" x1={fade[0]} y1={fade[1]} x2={fade[2]} y2={fade[3]}>
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        )}
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="-1000" y="-400" width="3600" height="2600">
          <path d={line(0)} fill="none" stroke={fade ? `url(#${id}f)` : "#fff"} strokeLinecap="butt" strokeWidth={Math.max(...widths) * bands.length + 30} pathLength={1} strokeDasharray="1 2" style={{ animation: `draw 1.7s ${wait}s cubic-bezier(.5,0,.25,1) both` }} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`}>
        {bands.map(([turn], i) => (
          <path key={turn} d={`${line(share(i))}${line(share(i + 1), true).replace("M", "L")}z`} fill={`url(#${id}${i})`} />
        ))}
      </g>
    </g>
  );
}
