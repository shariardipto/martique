"use client";

/* The rainbow: only straight lines and true circles, so its bands stay parallel and equally wide the whole way. */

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

/** Four bands around the hue of the page. At the shop's own hue: violet, pink, orange and yellow. */
const bands: [turn: number, from: [number, number], to: [number, number]][] = [
  [-122, [0.41, 0.16], [0.7, 0.095]],
  [-40, [0.61, 0.19], [0.85, 0.085]],
  [-8, [0.69, 0.2], [0.8, 0.125]],
  [34, [0.81, 0.155], [0.93, 0.07]],
];

interface RibbonProps {
  id: string;
  /** The way it goes. Every bend needs a radius of more than two bands. */
  track: Corner[];
  /** Width of one band. */
  width: number;
  /** Where the colours go from deep to pale: x1, y1, x2, y2. */
  shade: [number, number, number, number];
  /** Wait before it is drawn, in seconds. */
  wait?: number;
  flip?: boolean;
  /** Where it disappears: from clear at x1, y1 to gone at x2, y2. */
  fade?: [number, number, number, number];
}

export function Ribbon({ id, track, width, shade, wait = 0, flip, fade }: RibbonProps) {
  const back = [...track].reverse();
  const side = (i: number) => (i - bands.length / 2) * width * (flip ? -1 : 1);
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
          <path d={edge(track, 0)} fill="none" stroke={fade ? `url(#${id}f)` : "#fff"} strokeLinecap="butt" strokeWidth={width * bands.length + 30} pathLength={1} strokeDasharray="1 2" style={{ animation: `draw 1.7s ${wait}s cubic-bezier(.5,0,.25,1) both` }} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`}>
        {bands.map(([turn], i) => (
          <path key={turn} d={`${edge(track, side(i))}${edge(back, -side(i + 1)).replace("M", "L")}z`} fill={`url(#${id}${i})`} />
        ))}
      </g>
    </g>
  );
}
