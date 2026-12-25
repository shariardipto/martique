/*
 * The packing line of "Featured products": a machine that gets the paint of the factory, a lift, belts, and the cartons that ride on them.
 * All of it is measured in `--u`, the size of one unit of the drawing (see features/home/featured.tsx).
 */

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Gauge } from "./factory";
import { Art, type ArtProps } from "./kit";
import { cleatImage, parcelImage, railImage } from "./patterns";

const tile = (image: string, width: number, height: number): CSSProperties => ({ backgroundImage: image, backgroundSize: `calc(var(--u)*${width}) calc(var(--u)*${height})` });

/** The frame of a belt with its rollers. It stands still and runs across the whole window. */
export const Rail = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn("pointer-events-none absolute left-1/2 h-[calc(var(--u)*58)] w-screen -translate-x-1/2", className)} style={{ ...tile(railImage, 88, 58), backgroundPosition: "center" }} />
);

/** The part of a belt that moves, together with the cartons on it. */
export const Cleats = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn("pointer-events-none absolute h-[calc(var(--u)*10)]", className)} style={tile(cleatImage, 22, 10)} />
);

/* ---------- Cartons ---------- */

/** What you see of an open carton behind the product: the back wall, and the flaps to the left and right. 350 wide, its front edge is at y 40. */
export const CartonBack = (props: ArtProps) => (
  <Art box="0 0 350 40" {...props}>
    <path d="M0 40L22 6h306l22 34z" fill="#c9b592" />
    <path d="M0 40L22 6-6-7-31 27z" fill="#f1e4ca" />
    <path d="M350 40L328 6l28-13 25 34z" fill="#e6d6b7" />
  </Art>
);

/** The flap that hangs down in front, with what is left of the tape. */
export const CartonFlap = (props: ArtProps) => (
  <Art box="0 0 350 34" {...props}>
    <path d="M0 0h350l7 32H-7z" fill="#efe2c8" />
    <path d="M154 0h42v22l-7-5-7 6-7-6-7 6-7-6-7 5z" fill="#dcc79d" />
    <path d="M22 23v-11m-5 5 5-5 5 5M38 23v-11m-5 5 5-5 5 5" strokeWidth={2.4} />
  </Art>
);

const points = 14;
const scallops = Array.from({ length: points }, (_, i) => {
  const at = (step: number, r: number) => `${(Math.sin((step / points) * 2 * Math.PI) * r).toFixed(1)} ${(-Math.cos((step / points) * 2 * Math.PI) * r).toFixed(1)}`;
  return `${i ? "" : `M${at(0, 38)}`}Q${at(i + 0.5, 48)} ${at(i + 1, 38)}`;
}).join("");

/** A gold seal with two ribbons, for the rating. */
export const Seal = (props: ArtProps) => (
  <Art box="-45 -45 90 90" {...props}>
    <path d="M-20 26l-9 36 13-6 9 11 8-34zM20 26l9 36-13-6-9 11-8-34z" fill="url(#orange)" />
    <path d={`${scallops}z`} fill="url(#yellow)" />
    <circle r={30} fill="#fff8ec" strokeWidth={2.4} />
  </Art>
);

/** A closed carton that leaves on the second belt. */
export const Closed = (props: ArtProps) => (
  <Art box="0 0 190 150" {...props}>
    <path d="M0 0h190v150H0z" fill="#fffaf0" />
    <path d="M0 0h190v30H0z" fill="#efe2c8" />
    <path d="M78 0h34v52l-6-5-6 5-6-5-5 5-6-5-5 5z" fill="#dcc79d" />
    <path d="M150 126v-22m-9 9 9-9 9 9M122 126v-22m-9 9 9-9 9 9M112 134h48" />
  </Art>
);

/* ---------- Machines ---------- */

/** Where cartons go in or come out: a dark mouth with a rubber edge. It fills the height of its parent. */
const Mouth = ({ className }: { className?: string }) => (
  <span className={cn("absolute w-[calc(var(--u)*20)] rounded-[calc(var(--u)*7)] border-[3px] border-char bg-[#4a4649]", className)}>
    <span className="absolute inset-y-[4%] left-[18%] w-[16%] rounded-full bg-white/35" />
  </span>
);

/** A lamp on top of a machine. */
const Lamp = ({ color, className }: { color: string; className?: string }) => (
  <Art box="0 0 30 28" className={cn("absolute bottom-full w-[calc(var(--u)*26)]", className)}>
    <path d="M4 20V14a11 11 0 0 1 22 0v6z" fill={`url(#${color})`} />
    <path d="M10 13q1-4 6-5" stroke="#fff" />
    <path d="M0 20h30v8H0z" fill="url(#steel)" />
  </Art>
);

const cabinet = "pointer-events-none absolute border-[3px] border-char";
const Bolts = () => <path d="M14 14h.1M14 0h.1" strokeWidth={6} />;

/** Paint comes in on top, and cartons come out on the right. Only its last 96 units are on the screen. */
export const Packer = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn(cabinet, "w-[calc(var(--u)*150)] rounded-[calc(var(--u)*16)] bg-linear-to-br from-[#aaa6d6] to-[#5a57ab]", className)}>
    <Lamp color="orange" className="right-[calc(var(--u)*7)]" />
    <Art box="0 0 96 420" className="absolute top-0 right-0 w-[calc(var(--u)*96)]">
      <path d="M-40 16h22M8 14h40" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} />
      {/* The paint on its way down, behind glass */}
      <rect x={12} y={34} width={46} height={150} rx={23} fill="#dfeaf2" />
      <g stroke="none">
        {["#8f8bc8", "#f191b3", "#ff8455", "#ffc65c"].map((color, i) => (
          <path key={color} fill={color} d={i === 0 ? "M20 62v114q-6-6-6-16V62z" : i === 3 ? "M50 62v114q6-6 6-16V62z" : `M${10 + i * 10} 62h10.5v120h-10.5z`} />
        ))}
        <path d="M13.5 62q11-9 21.5 0t21.5 0v8h-43z" fill="#ffc65c" />
      </g>
      <rect x={12} y={34} width={46} height={150} rx={23} />
      <path d="M21 58v76" stroke="#fff" strokeOpacity={0.85} strokeWidth={4.5} />
      <Gauge x={35} y={228} r={25} />
      {["#ffc65c", "#f191b3", "#cbdc5d"].map((color, i) => (
        <circle key={color} cx={16 + i * 19} cy={280} r={6.5} fill={color} strokeWidth={2.4} />
      ))}
      <path d="M12 312h46M12 326h46M12 340h46" strokeWidth={4} />
      <g transform="translate(-6 372)">
        <Bolts />
      </g>
      <g transform="translate(36 372)">
        <Bolts />
      </g>
    </Art>
    <Mouth className="top-[6%] -right-[calc(var(--u)*3)] bottom-[calc(var(--u)*54)]" />
  </div>
);

/** Takes cartons from the first belt down to the second one. Its first 96 units are on the screen. A `single` one stands at the end of the only belt. */
export const Lift = ({ single, className }: { single?: boolean; className?: string }) => (
  <div aria-hidden className={cn(cabinet, "w-[calc(var(--u)*150)] rounded-[calc(var(--u)*16)] bg-linear-to-br from-[#fbbdd3] to-[#e25a87]", className)}>
    <Lamp color="yellow" className="left-[calc(var(--u)*40)]" />
    {/* The shaft: small parcels go down slowly behind the glass */}
    <span className="absolute inset-y-[calc(var(--u)*30)] left-[calc(var(--u)*28)] w-[calc(var(--u)*58)] overflow-hidden rounded-[calc(var(--u)*14)] border-[3px] border-char bg-[#dfeaf2]">
      <span className="absolute inset-x-0 -top-[calc(var(--u)*120)] bottom-0 motion-safe:animate-[lower_7s_linear_infinite]" style={{ ...tile(parcelImage, 52, 120), backgroundPosition: "top center", backgroundRepeat: "repeat-y" }} />
      <span className="absolute inset-y-[1.5%] left-[12%] w-[9%] rounded-full bg-white/80" />
    </span>
    {!single && <Mouth className="top-[5%] -left-[calc(var(--u)*3)] bottom-[calc(50%+var(--u)*46)]" />}
    <Mouth className={cn("-left-[calc(var(--u)*3)] bottom-[calc(var(--u)*54)]", single ? "top-[6%]" : "top-[55%]")} />
  </div>
);

/** Pale posts that carry the first belt, and the floor. */
export const Posts = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn("pointer-events-none absolute", className)}>
    {[382.5, 797.5].map((x) => (
      <span key={x} className="absolute inset-y-0 w-[calc(var(--u)*16)] -translate-x-1/2 border-x-3 border-[#d2c5b0] bg-[#eee2cf]" style={{ left: `calc(var(--u)*${x})` }} />
    ))}
  </div>
);

/** Feet of the last belt, and the floor they stand on. */
export const Feet = ({ className }: { className?: string }) => (
  <Art box="0 0 1440 64" className={className}>
    {[212, 512, 928, 1228].map((x) => (
      <g key={x}>
        <path d={`M${x - 9} 0h18v46h-18z`} fill="url(#steel)" />
        <path d={`M${x - 20} 46h40q5 0 5 5v7h-50v-7q0-5 5-5z`} fill="url(#steel)" />
      </g>
    ))}
    <path d="M-10 60H1070M1096 60h60M1180 60h270" />
  </Art>
);
