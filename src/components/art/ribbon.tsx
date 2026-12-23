"use client";

/* The rainbow. Worked out in the browser too, so only its few corner points travel with the page. */

export type Point = [number, number];

/** Points along a smooth curve through all the given ones. */
function curve(points: Point[], steps = 3): Point[] {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))]!;
  const mix = (a: number, b: number, c: number, d: number, t: number) =>
    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const line = points.slice(0, -1).flatMap((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return Array.from({ length: steps }, (_, k): Point => [mix(a[0], b[0], c[0], d[0], k / steps), mix(a[1], b[1], c[1], d[1], k / steps)]);
  });
  return [...line, points.at(-1)!];
}

/** The same curve, moved sideways. `offset` may change along the way. */
function beside(line: Point[], offset: (t: number) => number) {
  return line
    .map(([x, y], i) => {
      const [px, py] = line[Math.max(0, i - 1)]!;
      const [nx, ny] = line[Math.min(line.length - 1, i + 1)]!;
      const length = Math.hypot(nx - px, ny - py) || 1;
      const by = offset(i / (line.length - 1));
      return [x - ((ny - py) / length) * by, y + ((nx - px) / length) * by] as Point;
    });
}

/** The points as one smooth line, written short: every number counts from the point before it. */
function smooth(list: Point[]) {
  const near = (value: number) => Math.round(value * 10) / 10;
  const p = list.map(([x, y]) => [near(x), near(y)] as const);
  return p
    .slice(1)
    .map(([x, y], i) => {
      const [x0, y0] = p[i]!;
      const [xa, ya] = p[Math.max(0, i - 1)]!;
      const [xb, yb] = p[Math.min(p.length - 1, i + 2)]!;
      return `c${[(x - xa) / 6, (y - ya) / 6, x - x0 - (xb - x0) / 6, y - y0 - (yb - y0) / 6, x - x0, y - y0].map(near).join(" ")}`;
    })
    .join("");
}
const start = (list: Point[]) => list[0]!.map((value) => value.toFixed(1)).join(" ");

/** Four bands around the hue of the page. At the shop's own hue: violet, pink, orange and yellow. */
const bands: [turn: number, from: [number, number], to: [number, number]][] = [
  [-122, [0.41, 0.16], [0.7, 0.095]],
  [-40, [0.61, 0.19], [0.85, 0.085]],
  [-8, [0.69, 0.2], [0.8, 0.125]],
  [34, [0.81, 0.155], [0.93, 0.07]],
];

interface RibbonProps {
  id: string;
  points: Point[];
  /** Width of one band at the start and at the end. */
  width?: [number, number];
  /** Where the colours go from deep to pale: x1, y1, x2, y2. */
  shade: [number, number, number, number];
  /** Wait before it is drawn, in seconds. */
  wait?: number;
  flip?: boolean;
  /** Where it disappears: from clear at x1, y1 to gone at x2, y2. */
  fade?: [number, number, number, number];
}

export function Ribbon({ id, points, width = [40, 40], shade, wait = 0, flip, fade }: RibbonProps) {
  const line = curve(points);
  const wide = (t: number) => width[0] + (width[1] - width[0]) * t;
  const edges = Array.from({ length: bands.length + 1 }, (_, i) => beside(line, (t) => (i - bands.length / 2) * wide(t) * (flip ? -1 : 1)));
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
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="2600">
          <path d={`M${start(line)}${smooth(line)}`} fill="none" stroke={fade ? `url(#${id}f)` : "#fff"} strokeLinecap="butt" strokeWidth={Math.max(...width) * bands.length + 30} pathLength={1} strokeDasharray="1 2" style={{ animation: `draw 1.7s ${wait}s cubic-bezier(.5,0,.25,1) both` }} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`}>
        {bands.map(([turn], i) => {
          const back = [...edges[i + 1]!].reverse();
          return <path key={turn} d={`M${start(edges[i]!)}${smooth(edges[i]!)}L${start(back)}${smooth(back)}z`} fill={`url(#${id}${i})`} />;
        })}
      </g>
    </g>
  );
}
