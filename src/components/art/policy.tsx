"use client";

import { cn } from "@/lib/utils";
import { Art, CREAM, Face, Glove, INK, Limb, own, Shoe, type ArtProps } from "./kit";
import { BitCase, FoldBody, GlowBulb } from "./people";

/* Drawings of the privacy page and the terms. */

/** Fold lives in a safe, and waves from it. */
export const FoldInSafe = (props: ArtProps) => (
  <Art box="0 0 450 400" {...props}>
    <Limb d="M108 338v36M262 338v36" color="#8f8bc8" width={13} />
    <Shoe x={104} y={384} />
    <Shoe x={266} y={384} flip />
    {/* The door, wide open */}
    <path d="M318 84l104-30q12-3 12 9v292q0 12-12 9l-104-34z" fill="url(#violet)" />
    <path d="M338 112l70-19q8-2 8 6v216q0 8-8 6l-70-21z" fill="url(#steel)" />
    <path d="M434 112h12v26h-12M434 196h12v26h-12M434 280h12v26h-12" fill="url(#yellow)" />
    <ellipse cx={378} cy={206} rx={23} ry={31} fill="url(#yellow)" />
    <path d="M378 175v62M356 197l44 18M356 217l44-24" strokeWidth={5} />
    <ellipse cx={378} cy={206} rx={7} ry={9} fill={CREAM} />
    {/* The box */}
    <rect x={46} y={66} width={276} height={276} rx={30} fill="url(#violet)" />
    <path d="M66 110q0-24 24-24" stroke="#fff" strokeWidth={6} strokeOpacity={0.7} />
    <rect x={76} y={96} width={216} height={216} rx={16} fill="#494c53" />
    <path d="M79 118q0-19 19-19h172q19 0 19 19" stroke="#34363b" strokeWidth={8} />
    <g transform="translate(59 85) scale(1.25)">
      <FoldBody mouth="open" look={[4, 0]} />
    </g>
    <g style={own("wave 1.8s ease-in-out infinite", "5% 95%")}>
      <Limb d="M272 238q50-2 52-58" color="#ffb640" width={11} />
      <g transform="translate(324 166) scale(1.2)">
        <Glove x={0} y={0} />
      </g>
    </g>
  </Art>
);

/** The seal under a contract. */
const Seal = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-16 14l-10 44 17-9 11 15 6-48zM14 14l14 42-17-7-9 16-7-48z" fill="url(#violet)" />
    <path
      d={`M0-34${Array.from({ length: 12 }, (_, i) => {
        const at = (turn: number, r: number) => `${(Math.sin(turn) * r).toFixed(1)} ${(-Math.cos(turn) * r).toFixed(1)}`;
        return `Q${at(((i + 0.5) * Math.PI) / 6, 42)} ${at(((i + 1) * Math.PI) / 6, 34)}`;
      }).join("")}z`}
      fill="url(#pink)"
    />
    <path d="M-12 1l8 9 17-19" stroke={CREAM} strokeWidth={7} />
  </g>
);

/** Bit and Glow shake hands on it. They do it three times, and then hold on. */
export const Handshake = (props: ArtProps) => (
  <Art box="0 0 560 390" {...props}>
    <g transform="rotate(-3 280 150)">
      <path d="M176 26q0-14 14-14h180q14 0 14 14v262q0 14-14 14H190q-14 0-14-14z" fill="url(#cream)" />
      <text x={280} y={70} fontSize={46} textAnchor="middle" fill={INK} stroke="none" className="font-groovy">
        Deal!
      </text>
      <path d="M206 98h148M206 118h148M206 138h104" stroke="#cbc2b3" strokeWidth={6} />
      <path d="M206 188q8-22 16-4t14-6 12 4 14-4" stroke="#5a57ab" strokeWidth={4} />
      <path d="M204 204h66" strokeWidth={2.4} />
    </g>
    <Seal x={340} y={176} />

    <Limb d="M92 304v52M136 304v52" color="#8f8bc8" />
    <Shoe x={92} y={368} color="url(#pink)" />
    <Shoe x={138} y={368} flip color="url(#pink)" />
    <Limb d="M46 250q-34 4-26-34" color="#8f8bc8" />
    <Glove x={19} y={204} flip />

    <Limb d="M432 300v56M464 300v56" color="#cbc2b3" />
    <Shoe x={430} y={368} color="url(#violet)" />
    <Shoe x={468} y={368} flip color="url(#violet)" />
    <Limb d="M508 236q34-2 32-38" color="#ffb640" />
    <Glove x={540} y={184} />

    <g style={{ animation: "slide 420ms 900ms ease-in-out 3" }}>
      <Limb d="M172 256q52 28 100-2" color="#8f8bc8" />
      <Limb d="M392 238q-50 40-100 18" color="#ffb640" />
      <Glove x={292} y={254} turn={-84} />
      <Glove x={270} y={252} turn={84} flip />
    </g>
    <g transform="translate(6 136)">
      <BitCase look={[4, 0]} />
    </g>
    <g transform="translate(336 124) scale(1.12)">
      <GlowBulb look={[-4, 1]} />
    </g>
  </Art>
);

export type Light = "yes" | "maybe" | "no";

const lamps: { light: Light; y: number; on: string; off: string }[] = [
  { light: "no", y: 76, on: "#ff6a55", off: "#6b3f3d" },
  { light: "maybe", y: 170, on: "#ffc85c", off: "#6d5a38" },
  { light: "yes", y: 264, on: "#b9d14a", off: "#4d5a36" },
];

/** A traffic light with three faces. The one that is on is awake. */
export const TrafficLight = ({ light, className }: ArtProps & { light: Light }) => (
  <Art box="0 0 200 430" className={cn("block", className)}>
    <path d="M86 320h28v96H86z" fill="url(#steel)" />
    <path d="M58 428q0-18 18-18h48q18 0 18 18z" fill="url(#steel)" />
    <path d="M78 22q0-14 22-14t22 14z" fill="url(#steel)" />
    <rect x={38} y={20} width={124} height={304} rx={34} fill="#494c53" />
    <path d="M54 66q0-28 24-30" stroke="#fff" strokeWidth={5} strokeOpacity={0.35} />
    {lamps.map(({ light: name, y, on, off }) => {
      const awake = name === light;
      return (
        <g key={name}>
          <circle cx={100} cy={y} r={58} fill={on} stroke="none" className="transition-opacity duration-300" fillOpacity={0.35} opacity={awake ? 1 : 0} />
          <circle cx={100} cy={y} r={40} fill={awake ? on : off} className="transition-[fill] duration-300" />
          {awake ? (
            <g style={own("appear 260ms ease-out both")}>
              <Face x={100} y={y - 4} size={0.95} mouth={name === "yes" ? "open" : name === "maybe" ? "smile" : "oh"} look={[4, 1]} />
            </g>
          ) : (
            <path d={`M78 ${y - 2}q8 7 16 0M106 ${y - 2}q8 7 16 0M94 ${y + 15}h12`} strokeOpacity={0.55} />
          )}
          {/* The hood */}
          <path d={`M51 ${y + 2}V${y}a49 49 0 0 1 98 0v2h-9v-2a40 40 0 0 0-80 0v2z`} fill="#34363b" />
        </g>
      );
    })}
  </Art>
);

/** The face on the front of a big folder, with two hands that hold its edge. */
export const FolderFace = ({ full, className }: ArtProps & { full: boolean }) => (
  <Art box="0 0 240 92" className={cn("block", className)}>
    <Glove x={34} y={14} turn={180} />
    <Glove x={206} y={14} turn={180} flip />
    <Face x={120} y={46} size={1.25} mouth={full ? "open" : "smile"} look={[0, -4]} />
  </Art>
);
