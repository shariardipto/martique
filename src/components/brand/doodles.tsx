import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Hand-drawn artwork of the shop. Everything has the same dark line, and the ribbon follows the product's colour. */

type Point = [number, number];
const LINE = "var(--char)";
const CREAM = "var(--cream)";

/** Points along a smooth curve through all the given ones. */
function curve(points: Point[], steps = 18): Point[] {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))]!;
  const mix = (a: number, b: number, c: number, d: number, t: number) =>
    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  return points.slice(0, -1).flatMap((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return Array.from({ length: steps }, (_, k): Point => [mix(a[0], b[0], c[0], d[0], k / steps), mix(a[1], b[1], c[1], d[1], k / steps)]);
  });
}

/** The same curve, moved sideways by `offset`. */
function beside(line: Point[], offset: number) {
  return line
    .map(([x, y], i) => {
      const [px, py] = line[Math.max(0, i - 1)]!;
      const [nx, ny] = line[Math.min(line.length - 1, i + 1)]!;
      const length = Math.hypot(nx - px, ny - py) || 1;
      return `${i ? "L" : "M"}${(x - ((ny - py) / length) * offset).toFixed(1)} ${(y + ((nx - px) / length) * offset).toFixed(1)}`;
    })
    .join("");
}

/** Five stripes around the product's hue. At the shop's own hue they are indigo, pink, coral, orange and yellow. */
const stripes = [
  [0.6, 0.15, -120],
  [0.72, 0.15, -52],
  [0.68, 0.19, -14],
  [0.77, 0.16, 16],
  [0.87, 0.13, 42],
].map(([l, c, turn]) => `oklch(${l} ${c} calc(var(--h) + ${turn}))`);

export function Ribbon({ points, width = 26 }: { points: Point[]; width?: number }) {
  const line = curve(points);
  const paths = stripes.map((color, i) => ({ color, d: beside(line, (i - 2) * width) }));
  const draw = { strokeDasharray: 1, animation: "draw 1.9s cubic-bezier(.5,0,.2,1) both" } as CSSProperties;
  return (
    <g fill="none" strokeLinejoin="round">
      {paths.map(({ color, d }) => (
        <path key={color} d={d} pathLength={1} stroke={LINE} strokeWidth={width + 5} style={draw} />
      ))}
      {paths.map(({ color, d }) => (
        <path key={color} d={d} pathLength={1} stroke={color} strokeWidth={width - 2.5} style={draw} />
      ))}
    </g>
  );
}

function Doodle({ box, className, children }: { box: string; className?: string; children: ReactNode }) {
  return (
    <svg viewBox={box} aria-hidden className={cn("pointer-events-none", className)} fill="none" stroke={LINE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const Face = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={-13} rx={7} ry={9} fill="#fff" />
    <ellipse cx={13} rx={7} ry={9} fill="#fff" />
    <circle cx={-11} cy={2} r={3} fill={LINE} />
    <circle cx={15} cy={2} r={3} fill={LINE} />
    <path d="M-11 16q12 12 24 0" />
    <path d="M-27 12h5M24 12h5" stroke="oklch(0.72 0.15 10)" strokeWidth={5} />
  </g>
);

/** Fold, the shop's folder. Waves at everybody. */
export const Fold = ({ className }: { className?: string }) => (
  <Doodle box="0 0 170 190" className={className}>
    <path d="M62 142v32h-14M104 142v32h14" strokeWidth={6} />
    <path d="M30 96q-20 8-16 34M136 88q18-10 16-40" strokeWidth={6} />
    <circle cx={14} cy={132} r={8} fill={CREAM} />
    <circle cx={152} cy={44} r={8} fill={CREAM} />
    <path d="M30 40q0-10 10-10h28l12 14h48q10 0 10 10v84q0 10-10 10H40q-10 0-10-10z" fill="oklch(0.74 0.16 calc(var(--h) + 10))" />
    <path d="M44 34h70v40H44z" fill={CREAM} transform="rotate(-4 79 54)" />
    <path d="M22 72q-1-10 9-10h108q10 0 9 10l-8 66q-1 10-11 10H40q-10 0-11-10z" fill="oklch(0.83 0.14 calc(var(--h) + 30))" />
    <Face x={85} y={98} />
  </Doodle>
);

export const Pencil = ({ className }: { className?: string }) => (
  <Doodle box="0 0 130 130" className={className}>
    <g transform="rotate(42 65 65)">
      <path d="M6 52h16v26H6q-6-13 0-26z" fill="oklch(0.78 0.12 5)" />
      <path d="M22 52h10v26H22z" fill="#cfc9c2" />
      <path d="M32 52h62v26H32z" fill="oklch(0.85 0.15 85)" />
      <path d="M32 65h62" />
      <path d="M94 52l28 13-28 13z" fill={CREAM} />
      <path d="M112 60.500l10 4.500-10 4.500z" fill={LINE} />
    </g>
  </Doodle>
);

export const Cursor = ({ className }: { className?: string }) => (
  <Doodle box="0 0 90 100" className={className}>
    <path d="M14 10l58 46-26 3 14 27-13 7-14-27-19 18z" fill="oklch(0.78 0.13 5)" />
    <path d="M26 30l22 18" stroke={CREAM} strokeWidth={5} />
  </Doodle>
);

/** A shopping bag that is happy to see you. */
export const Bag = ({ className }: { className?: string }) => (
  <Doodle box="0 0 130 150" className={className}>
    <path d="M44 48V34q0-22 21-22t21 22v14" strokeWidth={6} stroke={CREAM} />
    <path d="M20 46h90l9 84q1 10-10 10H21q-11 0-10-10z" fill="oklch(0.62 0.15 285)" />
    <path d="M20 46h90l2 20H18z" fill="oklch(0.74 0.12 285)" />
    <Face x={65} y={92} />
  </Doodle>
);

export const Cloud = ({ className, hue = 5 }: { className?: string; hue?: number }) => (
  <Doodle box="0 0 260 120" className={className}>
    <path d="M10 108q-4-26 24-28 2-34 38-32 14-38 56-30 34 6 34 36 34-8 44 18 34-2 40 36z" fill={`oklch(0.78 0.13 ${hue})`} />
    <path d="M40 108q0-20 24-18 6-22 34-18 12-22 42-14 22 6 20 24 26-4 34 26z" fill={`oklch(0.87 0.09 ${hue + 30})`} />
  </Doodle>
);

const Puff = ({ x, y }: { x: number; y: number }) => (
  <g fill={CREAM} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
    {[0, 1.3].map((delay) => (
      <path key={delay} style={{ transformBox: "fill-box", transformOrigin: "center", animation: `puff 2.6s ${delay}s ease-out infinite both` }} d={`M${x} ${y}q-16 0-14-14 2-10 13-9 4-13 18-10 12 2 12 13 13 0 13 11 0 11-13 9z`} />
    ))}
  </g>
);

const Pipe = ({ d }: { d: string }) => (
  <>
    <path d={d} strokeWidth={26} strokeLinecap="butt" />
    <path d={d} stroke={CREAM} strokeWidth={20} strokeLinecap="butt" />
    <path d={d} stroke="#fff" strokeWidth={4} strokeLinecap="butt" transform="translate(-3 -4)" opacity={0.8} />
  </>
);

/** The machine that turns ideas into files. Runs along the top of a cream section. */
export const Machine = ({ className }: { className?: string }) => (
  <Doodle box="0 0 1440 330" className={className}>
    <Pipe d="M-20 90H150q40 0 40 40v60q0 40 40 40H470" />
    <Pipe d="M690 230h120q40 0 40-40V120q0-40 40-40h180q40 0 40 40v40q0 40 40 40h310" />
    <path d="M176 118h28v18h-28zM456 212h18v36h-18zM836 146h28v18h-28zM1096 118h28v18h-28z" fill={CREAM} />
    <circle cx={330} cy={230} r={27} fill="oklch(0.77 0.16 calc(var(--h) + 16))" />
    <circle cx={330} cy={230} r={16} fill={CREAM} />
    <path d="M330 230l8-9M330 218v2M318 230h2M340 230h2" />
    <Puff x={560} y={100} />
    <path d="M556 92h34v44h-34z" fill={CREAM} />
    <path d="M550 84h46v12h-46z" fill="oklch(0.68 0.19 calc(var(--h) - 14))" />
    <path d="M476 134h214q12 0 12 12v116q0 12-12 12H476q-12 0-12-12V146q0-12 12-12z" fill="#d9d2c6" />
    <path d="M490 156h110v74H490z" fill={LINE} />
    {stripes.map((color, i) => (
      <path key={color} d={`M${498 + i * 20} 224v-${22 + ((i * 17) % 40)}`} stroke={color} strokeWidth={12} strokeLinecap="butt" />
    ))}
    <circle cx={634} cy={172} r={13} fill="oklch(0.77 0.16 calc(var(--h) + 16))" />
    <circle cx={672} cy={172} r={13} fill="oklch(0.72 0.15 calc(var(--h) - 52))" />
    <path d="M622 206h62M622 220h40M490 250h194" />
    <path d="M488 274v22h34v-22M644 274v22h34v-22" fill="#d9d2c6" />
    <g style={{ animation: "bob 5s ease-in-out infinite", transformBox: "fill-box", transformOrigin: "center" }}>
      <path d="M980 118h52l18 18v66h-70z" fill={CREAM} />
      <path d="M1032 118v18h18" />
      <path d="M1015 146v30m-12-12l12 13 12-13" strokeWidth={6} stroke="oklch(0.62 0.19 calc(var(--h) - 14))" />
    </g>
    <path d="M1230 182l70-34v104l-70-34z" fill="oklch(0.85 0.15 85)" />
  </Doodle>
);

/** Where night ends and paper begins. */
export const Wave = ({ className, flip }: { className?: string; flip?: boolean }) => (
  <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className={cn("wave block h-14 w-full sm:h-24", flip && "-scale-y-100", className)}>
    <path d="M0 70C160 10 330 20 520 62s330 58 520 10 290-58 400-20V121H0z" fill="var(--wave, oklch(0.955 0.032 85))" stroke={LINE} strokeWidth={3} vectorEffect="non-scaling-stroke" />
  </svg>
);

const news = [
  "Pay once, download straight away",
  "Creators keep 90% of every sale",
  "Taka with SSLCommerz, dollars with Stripe",
  "Every product is checked before it goes on sale",
  "Only real buyers can write reviews",
];

/** The moving line above the menu. Read once by screen readers. */
export function Ticker() {
  return (
    <div className="night relative z-50 overflow-hidden border-b-2 border-cream/80 bg-stage-deep py-1.5 text-sm font-medium">
      <div className="flex w-max motion-safe:animate-[ticker_48s_linear_infinite]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {[...news, ...news].map((text, i) => (
              <li key={i} aria-hidden={i >= news.length} className="flex items-center whitespace-nowrap">
                {text}
                <span aria-hidden className="mx-5 text-pop">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
