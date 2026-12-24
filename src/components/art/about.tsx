"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, CREAM, Face, Glove, INK, Limb, Shoe, type ArtProps } from "./kit";
import { BitBody, FoldBody } from "./people";

/* Drawings of the About page: the front of the shop, the posters on the rope, and a rickshaw in Dhaka. */

/* ---------- The front of the shop ---------- */

/** A double lamp-lit door with its sign. The bottom of the drawing is the pavement. */
export const ShopDoor = (props: ArtProps) => (
  <Art box="0 0 240 470" {...props}>
    <path d="M14 452V104Q14 8 120 8t106 96v348z" fill="#e9b878" />
    <path d="M36 452V108Q36 30 120 30t84 78v344z" fill="url(#violet)" />
    <path d="M62 262V118q0-62 58-62t58 62v144z" fill="#ffe3a0" />
    <path d="M80 176v-52q0-28 20-38M80 206v-10" stroke="#fff" strokeWidth={7} />
    <path d="M120 96l-34 52M120 96l34 52" strokeWidth={2.6} />
    <circle cx={120} cy={94} r={5} fill="url(#steel)" />
    <rect x={72} y={146} width={96} height={48} rx={10} fill="#cbdc5d" />
    <text x={120} y={180} textAnchor="middle" fontSize={32} fill={INK} stroke="none" className="font-groovy">
      Open
    </text>
    <path d="M62 262h116" strokeWidth={5} />
    <rect x={62} y={296} width={116} height={122} rx={12} fill="#8f8bc8" />
    <rect x={76} y={310} width={88} height={94} rx={8} strokeWidth={2.4} strokeOpacity={0.5} />
    <circle cx={188} cy={280} r={8} fill="url(#yellow)" />
    <path d="M4 448h232v18H4z" fill="url(#steel)" />
  </Art>
);

/** A plant in a pot, next to the door. */
export const PotPlant = (props: ArtProps) => (
  <Art box="0 0 120 170" {...props}>
    <path d="M60 112Q58 70 60 40" strokeWidth={9} />
    <path d="M60 112Q58 70 60 40" strokeWidth={4} stroke="#8aa833" />
    <path d="M60 50Q32 46 30 16q26 2 30 34zM60 50q30-4 32-36-28 2-32 36zM59 84Q22 86 14 56q32-4 45 28zM60 84q38 0 46-30-34-2-46 30z" fill="url(#green)" />
    <path d="M24 108h72l-9 52q-1 6-7 6H40q-6 0-7-6z" fill="url(#orange)" />
    <path d="M18 98h84q4 0 4 4v12q0 4-4 4H18q-4 0-4-4v-12q0-4 4-4z" fill="url(#pink)" />
  </Art>
);

/** The sign over the door, on an iron arm. It holds the brush letter of the shop. */
export const HangingSign = ({ children, className }: ArtProps & { children: ReactNode }) => (
  <div className={cn("relative aspect-[180/210]", className)}>
    <Art box="0 0 180 210" className="absolute inset-0 size-full">
      <path d="M10 22h146M10 78q0-50 58-56" strokeWidth={11} />
      <path d="M10 22h146M10 78q0-50 58-56" strokeWidth={5} stroke="#cbc2b3" />
      <path d="M4 6h12v84H4z" fill="url(#steel)" />
      <path d="M78 24v34M132 24v34" strokeWidth={3} />
      <circle cx={105} cy={128} r={72} fill="url(#violet)" />
      <circle cx={105} cy={128} r={60} stroke="#ffc85c" strokeWidth={5} strokeDasharray=".1 13" />
    </Art>
    {children}
  </div>
);

/* ---------- The posters ---------- */

const facts = [
  ["File", "ZIP"],
  ["Size", "8 KB"],
  ["Updated", "1 Nov"],
  ["Sold", "23"],
] as const;

/** A label with the facts, and a magnifier over it. */
export const LabelArt = (props: ArtProps) => (
  <Art box="0 0 320 210" {...props}>
    <g transform="rotate(-5 120 108)">
      <path d="M22 26h152l32 30v128q0 10-10 10H22q-10 0-10-10V36q0-10 10-10z" fill="url(#cream)" />
      <circle cx={181} cy={56} r={7} fill="#7fa6d8" />
      {facts.map(([name, value], i) => (
        <g key={name} transform={`translate(28 ${66 + i * 34})`} stroke="none" fill={INK} fontSize={19}>
          <text>{name}</text>
          <text x={138} textAnchor="end" fontWeight={700}>
            {value}
          </text>
          {i < 3 && <path d="M0 11h138" stroke={INK} strokeWidth={2.4} strokeOpacity={0.25} strokeDasharray="1 7" />}
        </g>
      ))}
    </g>
    <g className="transition-transform duration-500 group-hover:-translate-x-8 group-hover:-translate-y-6">
      <path d="M276 146l26 32" strokeWidth={20} />
      <path d="M276 146l26 32" strokeWidth={14} stroke="#ff8a57" />
      <circle cx={246} cy={110} r={48} fill="url(#pink)" />
      <circle cx={246} cy={110} r={36} fill="#eaf5fb" />
      <path d="M232 111l10 11 20-24" strokeWidth={10} stroke="#6f8f26" />
      <path d="M220 102q5-15 18-18" stroke="#fff" strokeWidth={5} />
      <Glove x={298} y={174} turn={-36} />
    </g>
  </Art>
);

const at = (angle: number, r: number) => `${(160 + r * Math.cos((angle * Math.PI) / 180)).toFixed(1)} ${(108 + r * Math.sin((angle * Math.PI) / 180)).toFixed(1)}`;

/** Every sale is a pie: the slice that is cut off is really a tenth of it. */
export const PieArt = (props: ArtProps) => {
  const [from, to] = [-74, -38];
  return (
    <Art box="0 0 320 210" {...props}>
      <ellipse cx={160} cy={196} rx={108} ry={10} fill={INK} fillOpacity={0.14} stroke="none" />
      <path d={`M160 108L${at(to, 88)}A88 88 0 1 1 ${at(from, 88)}z`} fill="url(#orange)" />
      <path d={`M160 108L${at(to, 72)}A72 72 0 1 1 ${at(from, 72)}z`} fill="url(#yellow)" strokeWidth={2.4} />
      {[20, 96, 150, 200, 244].map((angle, i) => {
        const [cx, cy] = at(angle, 54 + (i % 2) * 5).split(" ");
        return <circle key={angle} cx={cx} cy={cy} r={8.5} fill="url(#pink)" strokeWidth={2.4} />;
      })}
      <Face x={146} y={112} size={0.98} mouth="open" look={[4, -4]} />
      <g className="transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-3">
        <g transform="translate(13 -14)">
          <path d={`M160 108L${at(from, 88)}A88 88 0 0 1 ${at(to, 88)}z`} fill="url(#orange)" />
          <path d={`M160 108L${at(from, 72)}A72 72 0 0 1 ${at(to, 72)}z`} fill="url(#yellow)" strokeWidth={2.4} />
          <circle cx={194} cy={56} r={8.500} fill="url(#pink)" strokeWidth={2.4} />
        </g>
      </g>
      {(
        [
          [58, 168, 96, "90%", "creator"],
          [274, 74, 78, "10%", "us"],
        ] as const
      ).map(([x, y, w, share, who]) => (
        <g key={who} transform={`translate(${x} ${y})`} textAnchor="middle">
          <rect x={-w / 2} y={-26} width={w} height={54} rx={14} fill={CREAM} />
          <text y={2} fontSize={25} fill={INK} stroke="none" className="font-groovy">
            {share}
          </text>
          <text y={19} fontSize={14.500} fontWeight={600} fill={INK} stroke="none">
            {who}
          </text>
        </g>
      ))}
    </Art>
  );
};

/** What a creator writes under their work. */
export const Signature = (props: ArtProps) => (
  <Art box="0 0 120 30" line={3.4} {...props}>
    <path d="M8 22Q22-6 26 8T14 24q10-10 20-8t10 4q4-14 10-6t8 6q6-12 12-4t8 2q8-10 14-2t18-4" />
  </Art>
);

/** A clothes peg on the rope. */
export const Peg = (props: ArtProps) => (
  <Art box="0 0 26 52" {...props}>
    <path d="M6 4h14q3 0 3 3l-2 38q0 3-3 3H8q-3 0-3-3L3 7q0-3 3-3z" fill="url(#yellow)" />
    <path d="M4 18h18M13 24v20" strokeWidth={2.4} />
  </Art>
);

/* ---------- Dhaka ---------- */

const Window = ({ x, y, w = 12, h = 16 }: { x: number; y: number; w?: number; h?: number }) => <path d={`M${x} ${y}h${w}v${h}h-${w}z`} />;

const Palm = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} strokeWidth={3 / size}>
    <path d="M-6 0Q-2-60 6-104h9Q10-50 8 0z" fill="#e88d5c" />
    <path d="M10-104q-34-30-62-4 32-6 62 4-30 4-44 34 24-18 44-34 0 24 14 40 2-22-14-40 26-2 50 20-14-28-50-20 26-22 54-12-26-26-54 12-4-28-24-36 0 20 24 36z" fill="#f0976a" />
  </g>
);

/** Rooftops of Dhaka, drawn twice so they can go by without an end: the parliament house, a riverside palace, new towers and palms. */
export const Dhaka = (props: ArtProps) => (
  <Art box="0 0 2880 300" {...props}>
    <g id="dhaka" stroke="#c8693f" strokeWidth={3} fill="#f6a276">
      {/* Towers */}
      <path d="M-20 306V170h70v136zM58 306V84h62v222zM76 84V56h26v28M89 56V28M128 306V138h84v168zM128 138l84-26v26" />
      <g fill="#ffc698" strokeWidth={2}>
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row}>
            <Window x={70} y={104 + row * 34} />
            <Window x={96} y={104 + row * 34} />
            {row < 4 && <Window x={142} y={156 + row * 34} w={56} h={14} />}
          </g>
        ))}
        <Window x={0} y={190} w={34} h={12} />
        <Window x={0} y={218} w={34} h={12} />
        <Window x={0} y={246} w={34} h={12} />
      </g>
      <Palm x={258} y={306} size={1.2} />
      <Palm x={318} y={306} size={0.92} />
      {/* The parliament house: plain walls with big round and three-sided openings */}
      <path d="M392 306V190h62v116zM832 306V190h62v116z" fill="#ee9365" />
      <path d="M440 306V146h96v160zM750 306V146h96v160z" />
      <path d="M520 306V104q123-34 246 0v202z" fill="#f9ad83" />
      <path d="M560 306V96M726 306V96" strokeWidth={2.4} />
      <g fill="#c8693f" stroke="none">
        <circle cx={643} cy={186} r={42} />
        <path d="M488 176l28 62h-56zM798 176l28 62h-56z" />
        <path d="M532 150h12v120h-12zM742 150h12v120h-12zM612 252h62v54h-62zM416 214h14v66h-14zM856 214h14v66h-14z" />
      </g>
      <Palm x={960} y={306} size={1.05} />
      {/* The palace by the river */}
      <path d="M1010 306v-96h350v96z" fill="#f9ad83" />
      <path d="M1000 210h370v-14h-370z" />
      <path d="M1132 196v-50h106v50zM1124 146h122v-12h-122z" />
      <path d="M1136 134q-8-66 49-86 57 20 49 86zM1185 48V20" fill="#ee9365" />
      <circle cx={1185} cy={20} r={6} />
      <g fill="#c8693f" stroke="none">
        {[1030, 1076, 1244, 1290].map((x) => (
          <path key={x} d={`M${x} 270v-28q0-14 16-14t16 14v28z`} />
        ))}
        <path d="M1158 306v-54q0-26 27-26t27 26v54zM1150 184v-18q0-8 8-8t8 8v18zM1177 184v-18q0-8 8-8t8 8v18zM1204 184v-18q0-8 8-8t8 8v18z" />
      </g>
      <Palm x={1406} y={306} size={0.86} />
    </g>
    <use href="#dhaka" x={1440} />
  </Art>
);

/** A wheel of the rickshaw. It turns as a picture of its own. */
export const RickshawWheel = (props: ArtProps) => (
  <Art box="0 0 160 160" {...props}>
    <circle cx={80} cy={80} r={73} strokeWidth={15} />
    <circle cx={80} cy={80} r={64} fill="#fff8ec" fillOpacity={0.35} stroke="#cbc2b3" strokeWidth={5} />
    <path d="M80 20v120M20 80h120M37.600 37.600l84.800 84.800M122.400 37.600L37.600 122.400M57 24.600l46 110.800M103 24.600L57 135.400M24.600 57l110.800 46M135.400 57L24.600 103" strokeWidth={2} />
    <circle cx={80} cy={80} r={13} fill="url(#yellow)" />
    <path d="M80 34a46 46 0 0 1 40 24" stroke="#ff7d8f" strokeWidth={5} />
  </Art>
);

/** Fold pedals, Bit is the passenger. Drawn without its wheels. */
export const Rickshaw = (props: ArtProps) => (
  <Art box="0 0 700 440" {...props}>
    <path d="M176 296v60M278 296l22 44" strokeWidth={15} />
    <path d="M176 296v60M278 296l22 44" strokeWidth={9} stroke="#a9c149" />
    <g transform="translate(0 -52)">
      {/* Inside of the hood, and the passenger */}
    <path d="M64 262C44 130 92 44 206 40q50 0 80 34L268 262z" fill="#494c53" />
    <g transform="translate(92 118) scale(.76)">
      <BitBody look={[4, 1]} />
    </g>
    {/* Hood */}
    <path d="M58 270C32 116 92 24 208 22c40 0 70 14 92 40l-34 26c-16-14-34-20-56-20-74 2-106 78-94 202z" fill="url(#pink)" />
    <path d="M96 262C84 130 124 56 208 48M80 118l42 20M118 58l28 34M190 24l6 40M256 34l-14 36" strokeWidth={2.600} />
    {(
      [
        [82, 178, "yellow"],
        [92, 108, "green"],
        [152, 52, "yellow"],
        [224, 42, "green"],
      ] as const
    ).map(([x, y, color]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        {[0, 72, 144, 216, 288].map((turn) => (
          <circle key={turn} cy={-8} r={6.500} fill={`url(#${color})`} strokeWidth={2.2} transform={`rotate(${turn})`} />
        ))}
        <circle r={4.500} fill={CREAM} strokeWidth={2.2} />
      </g>
    ))}
    <path d="M270 86q6 14 0 26-12 2-14-10M300 62q12 8 10 24-12 4-20-10" fill="url(#yellow)" strokeWidth={2.600} />
    {/* Seat and the painted side */}
    <path d="M70 252h206q12 0 12 12v14H60v-14q0-12 10-12z" fill="url(#violet)" />
    <path d="M56 278h238l-20 54q-4 10-16 10H92q-14 0-20-12z" fill="url(#blue)" />
    <path d="M72 288h206l-13 36q-3 8-12 8H98q-10 0-14-9z" stroke={CREAM} strokeWidth={4} strokeDasharray=".1 11" />
    <text x={176} y={322} textAnchor="middle" fontSize={34} fill={CREAM} strokeWidth={6} className="font-groovy" style={{ paintOrder: "stroke" }}>
      Martique
    </text>
    </g>
    {/* Floor for the feet, frame and fork */}
    <path d="M276 338h78l16-20" strokeWidth={15} />
    <path d="M276 338h78l16-20" strokeWidth={9} stroke="#e9b878" />
    {["M176 356h236l-34-128M412 356l112-150M386 250l138-32", "M518 176l64 180", "M518 176q-4-24-34-22"].map((d) => (
      <g key={d}>
        <path d={d} strokeWidth={15} />
        <path d={d} strokeWidth={9} stroke="#a9c149" />
      </g>
    ))}
    <path d="M350 218h62q8 0 6 8t-12 8h-44q-14 0-12-16z" fill="url(#orange)" />
    {/* The leg behind, the pedals, the leg in front */}
    <path d="M412 356l22-26" strokeWidth={8} />
    <Limb d="M392 206q52 50 44 116" color="#ffb640" />
    <Shoe x={440} y={326} flip color="url(#pink)" />
    <circle cx={412} cy={356} r={20} fill="url(#yellow)" />
    <circle cx={412} cy={356} r={8} fill={CREAM} />
    <path d="M412 356l-20 28" strokeWidth={8} />
    <g transform="translate(296 70) scale(.84)">
      <FoldBody mouth="open" look={[5, 1]} />
    </g>
    <Limb d="M368 212q22 80 24 164" color="#ffb640" />
    <Shoe x={396} y={384} flip color="url(#pink)" />
    <Limb d="M440 172q30 14 44-8" color="#ffb640" />
    <Glove x={488} y={156} turn={54} />
    {/* Bell and mudguard */}
    <circle cx={520} cy={166} r={11} fill="url(#steel)" />
    <path d="M508 318q26-54 86-50" strokeWidth={13} />
    <path d="M508 318q26-54 86-50" strokeWidth={7} stroke="#ff7d5c" />
  </Art>
);

/** A paper kite with its tail. The string leaves the picture at the bottom. */
export const Kite = ({ color, ...props }: ArtProps & { color: string }) => (
  <Art box="0 0 120 230" {...props}>
    <path d="M60 104q-22 40-8 76t-26 60" strokeWidth={2.2} />
    <path d="M60 6l50 48-50 56L10 54z" fill={`url(#${color})`} />
    <path d="M60 6v104M10 54q50-26 100 0" strokeWidth={2.600} />
    <path d="M48 142l-18-6 2 18zM48 142l18 6-12 12zM52 184l-18-4 4 16zM52 184l18 4-12 12z" fill={CREAM} strokeWidth={2.4} />
  </Art>
);
