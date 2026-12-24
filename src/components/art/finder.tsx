import { cn } from "@/lib/utils";
import { Art, CREAM, Face, type ArtProps } from "./kit";
import { TubeHead } from "./people";

/* Drawings of the product finder. */

/** Only the head of Tube, next to what it says. */
export const TubeFace = ({ happy, className }: ArtProps & { happy?: boolean }) => (
  <Art box="96 8 228 212" line={5} className={cn("block", className)}>
    <TubeHead still mouth={happy ? "open" : "smile"} look={[2, 3]} />
  </Art>
);

/** The head of the idea machine: it looks down at its reels, and its lamps are on while they turn. */
export const MachineHead = ({ on, className }: ArtProps & { on: boolean }) => (
  <Art box="0 0 360 132" className={cn("block", className)}>
    <path d="M44 132V96q0-84 136-84t136 84v36z" fill="url(#violet)" />
    <path d="M64 92q4-50 62-60" stroke="#fff" strokeWidth={6} strokeOpacity={0.65} />
    {[
      [26, "#ffc65c"],
      [334, "#cbdc5d"],
    ].map(([x, color], i) => (
      <g key={x}>
        <path d={`M${Number(x) - 16} 132v-14q0-6 6-6h20q6 0 6 6v14z`} fill="url(#steel)" />
        <path d={`M${Number(x) - 15} 112V96a15 15 0 0 1 30 0v16z`} fill={String(color)} style={on ? { animation: `glimmer 420ms ${-i * 210}ms steps(2) infinite` } : undefined} />
      </g>
    ))}
    <Face x={180} y={74} size={1.45} mouth={on ? "oh" : "open"} look={on ? [0, 5] : [0, 3]} />
  </Art>
);

/** The lever at the side. Its arm goes down when it is pulled. */
export const Lever = ({ down, className }: ArtProps & { down: boolean }) => (
  <Art box="0 0 90 230" className={cn("block", className)}>
    <g className={cn("transition-transform duration-300 ease-[cubic-bezier(0.3,1.5,0.5,1)] group-hover:rotate-6", down && "rotate-[42deg] group-hover:rotate-[42deg]")} style={{ transformOrigin: "28px 168px" }}>
      <path d="M28 168L62 52" strokeWidth={17} />
      <path d="M28 168L62 52" stroke="#cbc2b3" strokeWidth={11} />
      <circle cx={65} cy={38} r={24} fill="url(#yellow)" />
      <path d="M52 34q3-9 12-10" stroke="#fff" strokeWidth={5} strokeOpacity={0.8} />
    </g>
    <path d="M0 132h22q26 0 26 36t-26 36H0z" fill="url(#steel)" />
    <circle cx={24} cy={168} r={8} fill={CREAM} />
  </Art>
);
