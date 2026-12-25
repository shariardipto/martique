/* Pale tools on the walls of the factory. They run by themselves, and every part that moves is a picture of its own: see art/factory.tsx. */

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, SAND, type ArtProps } from "./kit";

export const PALE = { fill: "#eee2cf", stroke: "#d2c5b0" };

/** All teeth are the same size and pass at the same pace, in seconds. That's why any two of these wheels fit into each other. */
const TOOTH = 24;
const PACE = 1.4;
/** Where the teeth of two wheels meet. */
const reach = (teeth: number) => (teeth * TOOTH) / (2 * Math.PI);

/** A place `wide` by `high` units. Parts are placed by their middle. */
const Place = ({ wide, high, className, style, children }: ArtProps & { wide: number; high: number; children: ReactNode }) => (
  <div aria-hidden className={cn("pointer-events-none absolute", className)} style={{ ...style, aspectRatio: `${wide}/${high}` }}>
    {children}
  </div>
);
const within = (wide: number, high: number) => (x: number, y: number, width: number, height = width): CSSProperties => ({
  left: `${(((x - width / 2) / wide) * 100).toFixed(3)}%`,
  top: `${(((y - height / 2) / high) * 100).toFixed(3)}%`,
  width: `${((width / wide) * 100).toFixed(3)}%`,
});

const turning = "absolute motion-safe:animate-[spin_var(--lap)_linear_infinite]";
const lap = (seconds: number) => ({ "--lap": `${seconds.toFixed(2)}s` }) as CSSProperties;

/** `turn`: where its first tooth points, in degrees from the top. */
function Cog({ x, y, teeth, turn = 0, back, at }: { x: number; y: number; teeth: number; turn?: number; back?: boolean; at: ReturnType<typeof within> }) {
  const r = reach(teeth);
  const half = r + 9;
  return (
    <Art moves box={`${-half} ${-half} ${half * 2} ${half * 2}`} line={2.6} className={turning} style={{ ...at(x, y, half * 2), ...lap(teeth * PACE), ...(back && { animationDirection: "reverse" }) }}>
      <g {...PALE} transform={`rotate(${turn})`}>
        {Array.from({ length: teeth }, (_, i) => (
          <path key={i} transform={`rotate(${(i * 360) / teeth}) translate(0 ${-r})`} d="M-6.6 9L-4.7-3.6q.4-2.4 2.6-2.4h4.2q2.2 0 2.6 2.4L6.6 9z" />
        ))}
        <circle r={r - 7} />
        <circle r={(r - 7) * 0.56} />
        <circle r={(r - 7) * 0.36} fill={SAND} />
      </g>
    </Art>
  );
}

/** Two wheels, one driving the other. */
export function Cogs(props: ArtProps) {
  const [big, small, angle] = [10, 6, 145];
  const far = reach(big) + reach(small) + 0.8;
  const [x, y] = [82, 48];
  const at = within(130, 120);
  return (
    <Place wide={130} high={120} {...props}>
      <Cog at={at} x={x} y={y} teeth={big} turn={angle + 90} />
      {/* A gap of the small wheel waits where a tooth of the big one comes. */}
      <Cog at={at} x={x + far * Math.cos((angle * Math.PI) / 180)} y={y + far * Math.sin((angle * Math.PI) / 180)} teeth={small} turn={angle - 90 + 180 / small} back />
    </Place>
  );
}

/** A wheel that drives a small one with a belt. The marks on the belt move by one place and start again, and the wheels hide where. */
export function BeltDrive(props: ArtProps) {
  const teeth = 9;
  const [r1, r2, mark] = [reach(teeth) - 7, 19, 9];
  const [x1, y1, x2, y2] = [46, 82, 140, 40];
  const at = within(172, 128);
  const middle = Math.atan2(y2 - y1, x2 - x1);
  const open = Math.acos((r1 - r2) / Math.hypot(x2 - x1, y2 - y1));
  const sides = [-open, open].map((turn) => {
    const [cos, sin] = [Math.cos(middle + turn), Math.sin(middle + turn)];
    return [x1 + r1 * cos, y1 + r1 * sin, x2 + r2 * cos, y2 + r2 * sin] as const;
  });
  const speed = (2 * Math.PI * r1) / (teeth * PACE);
  return (
    <Place wide={172} high={128} {...props}>
      <Art box="0 0 172 128" line={2.6} className="absolute inset-0 w-full">
        <path d={sides.map(([ax, ay, bx, by]) => `M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`).join("")} {...PALE} />
      </Art>
      {sides.map(([ax, ay, bx, by], i) => {
        const long = Math.hypot(bx - ax, by - ay) + mark;
        // Above, the belt runs to the small wheel, below it comes back. The marks are on its inner side.
        const turn = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI + (i ? 180 : 0);
        return (
          <span key={i} className="absolute block" style={{ ...at((ax + bx) / 2, (ay + by) / 2, long, 10), rotate: `${turn.toFixed(2)}deg` }}>
            <Art moves box={`0 -5 ${long.toFixed(1)} 10`} line={2.6} className="motion-safe:animate-[roll-on_var(--lap)_linear_infinite]" style={{ ...lap(mark / speed), "--step": `${((mark / long) * 100).toFixed(3)}%` } as CSSProperties}>
              <path d={Array.from({ length: Math.floor(long / mark) }, (_, n) => `M${(n * mark).toFixed(1)} 0v4`).join("")} {...PALE} />
            </Art>
          </span>
        );
      })}
      <Cog at={at} x={x1} y={y1} teeth={teeth} />
      <Art moves box="-22 -22 44 44" line={2.6} className={turning} style={{ ...at(x2, y2, 44), ...lap((teeth * PACE * r2) / r1) }}>
        <g {...PALE}>
          <circle r={r2} />
          {[0, 72, 144, 216, 288].map((angle) => (
            <circle key={angle} transform={`rotate(${angle}) translate(0 -12.4)`} r={2.4} fill={SAND} strokeWidth={1.8} />
          ))}
          <circle r={5.4} fill={SAND} />
        </g>
      </Art>
    </Place>
  );
}

/** The pen of drawing programs. Its handle rocks as if someone is trying out curves. */
export function CurvePen(props: ArtProps) {
  const at = within(144, 128);
  return (
    <Place wide={144} high={128} {...props}>
      <Art moves box="-30 0 60 110" className="absolute origin-top motion-safe:animate-[sway_5s_ease-in-out_infinite]" style={{ ...at(72, 71, 60, 110) }}>
        <g {...PALE}>
          <path d="M0 8l24 46-14 30h-20l-14-30zM-12 90h24v13h-24zM0 8V48" />
          <circle cy={55} r={8} fill={SAND} />
        </g>
      </Art>
      <Art moves box="-72 -12 144 24" className="absolute motion-safe:animate-[wave_5s_ease-in-out_infinite]" style={at(72, 16, 144, 24)}>
        <g {...PALE}>
          <path d="M-56 0H-9M9 0H56" />
          <circle cx={-61} r={5} />
          <circle cx={61} r={5} />
          <path d="M-8-8H8V8H-8z" />
        </g>
      </Art>
    </Place>
  );
}
