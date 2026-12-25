import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, CREAM, Face, Glove, INK, Limb, Shoe, type ArtProps } from "./kit";
import { ProductShape } from "./objects";
import { BitCase, FoldBody } from "./people";

/* Pages nobody wants to see: the dark store room (not found), the shelf that came down (error), the box on its way (loading) and the rope (no access). */

const layer = "absolute inset-0 size-full";

/* ---------- The store room ---------- */

export const ROOM = "0 0 760 340";
/** Where the torch is, and how far its light reaches. */
export const TORCH = { x: 176, y: 254, reach: 96 };

const four = (x: number, fill: string, turn: number) => (
  <g transform={`rotate(${turn} ${x} 262)`} className="font-groovy" fontSize={246} textAnchor="middle">
    <text x={x - 7} y={269} fill={INK} strokeWidth={8}>
      4
    </text>
    <text x={x} y={262} fill={fill} strokeWidth={9} style={{ paintOrder: "stroke" }}>
      4
    </text>
  </g>
);

const web = "M0 0M56 40h92M56 40v78M56 40l66 58M112 40q-6 34-20 34-22 8-36 26M84 40q-2 16-10 18-10 4-18 14M140 40q-8 46-28 52-30 8-56 22";

/** Everything in the room, without the wall. */
const Things = () => (
  <>
    <path d="M40-10h16v360H40zM704-10h16v360h-16z" fill="url(#steel)" />
    <path d="M48 20v.1M48 52v.1M48 300v.1M712 20v.1M712 52v.1M712 300v.1" strokeWidth={6} />
    <path d={web} strokeWidth={2} />
    <path d="M704 40h-60M704 40v56M704 40l-44 42M664 40q4 22 14 24 12 6 26 20" strokeWidth={2} />
    <path d="M24 262h712v17H24z" fill="#e9b878" />
    <path d="M60 271h70M190 270h40M300 272h90M470 270h60M600 271h80" strokeWidth={2} stroke="#c08f52" />
    {/* Below: two boxes nobody has opened for a while */}
    <path d="M470 292h112v50H470z" fill="#d9a866" />
    <path d="M516 292h20v22h-20z" fill={CREAM} />
    <path d="M592 304h86v38h-86z" fill="#e9b878" />
    <path d="M626 304h16v15h-16z" fill={CREAM} />
    {four(218, "url(#orange)", -3)}
    {/* The zero is a hole with somebody in it */}
    <path d="M373 104c48 0 78 34 78 82s-30 83-78 83-78-35-78-83 30-82 78-82z" fill={INK} strokeWidth={8} />
    <path d="M380 97c48 0 78 34 78 82s-30 83-78 83-78-35-78-83 30-82 78-82z" fill="url(#pink)" strokeWidth={5} />
    <path d="M318 158q8-34 38-42" stroke="#fff" strokeWidth={7} />
    <path d="M380 130c26 0 40 20 40 49s-14 50-40 50-40-21-40-50 14-49 40-49z" fill="#5a57ab" strokeWidth={5} />
    {four(542, "url(#violet)", 3)}
    {/* A label on a string */}
    <path d="M590 148q22 6 30 30" strokeWidth={2.4} />
    <path d="M610 176l22-2 14 14-4 44-36-4 4-44z" fill={CREAM} />
    <text x={625} y={221} fontSize={34} textAnchor="middle" fill={INK} stroke="none" className="font-groovy">
      ?
    </text>
  </>
);

/** Eyes in the dark. They sit exactly where the faces are when the light comes. */
const inTheDark = [
  [380, 178, 0.8],
  [120, 92, 0.42],
  [330, 317, 0.5],
] as const;

const Friends = () => (
  <>
    {/* Bit, in the hole of the zero */}
    <clipPath id="hole">
      <path d="M380 133c24 0 37 18 37 46s-13 47-37 47-37-19-37-47 13-46 37-46z" />
    </clipPath>
    <g clipPath="url(#hole)">
      <path d="M338 160q0-10 10-10h64q10 0 10 10v80h-84z" fill="url(#cream)" />
      <Face x={380} y={178} size={0.8} mouth="oh" look={[0, 2]} />
    </g>
    {/* A spider on its thread */}
    <path d="M120-10v84" strokeWidth={2.4} />
    <path d="M104 88q-14-6-16-18M103 96q-16 0-22-10M136 88q14-6 16-18M137 96q16 0 22-10" strokeWidth={3} />
    <circle cx={120} cy={94} r={19} fill="url(#blue)" />
    <Face x={120} y={92} size={0.42} mouth="smile" look={[0, 2]} />
    {/* A mouse on the floor */}
    <path d="M362 338q30 4 34-14" strokeWidth={4} />
    <circle cx={311} cy={298} r={11} fill="url(#pink)" />
    <circle cx={349} cy={298} r={11} fill="url(#pink)" />
    <path d="M300 342q0-40 30-40t34 40z" fill="url(#steel)" />
    <Face x={330} y={317} size={0.5} mouth="smile" look={[-2, 1]} />
  </>
);

/** The room with the light on. */
export const RoomLit = ({ className }: ArtProps) => (
  <Art box={ROOM} className={className}>
    <path d="M0 0h760v340H0z" fill="#ffe0a3" stroke="none" />
    <path d="M118 0v340M206 0v340M294 0v340M382 0v340M470 0v340M558 0v340M646 0v340" strokeWidth={2} strokeOpacity={0.12} />
    <path d="M0 338h760" strokeWidth={6} />
    <Things />
    <Friends />
  </Art>
);

/** The same room without light: shapes you can only guess, and eyes. */
export const RoomDark = ({ className }: ArtProps) => (
  <div className={className}>
    <Art box={ROOM} className={cn(layer, "opacity-[0.17] grayscale")}>
      <Things />
    </Art>
    <Art box={ROOM} className={layer}>
      {inTheDark.map(([x, y, size], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
          <g className="blink" style={{ animationDelay: `${-i * 1.7}s` }}>
            {[-13, 13].map((side) => (
              <g key={side} stroke="none">
                <ellipse cx={side} rx={9.5} ry={12.5} fill="#fff" />
                <ellipse cx={side} cy={2} rx={5.4} ry={7.8} fill={INK} />
              </g>
            ))}
          </g>
        </g>
      ))}
    </Art>
  </div>
);

/** Fold with his torch, in front of the shelf. The torch is a group of its own, so it can turn. */
export const FoldWithTorch = ({ children, className }: ArtProps & { children: ReactNode }) => (
  <Art box={ROOM} className={className}>
    <g transform="translate(-26 128) scale(.92)">
      <Limb d="M80 180v34M120 180v34" color="#ffb640" />
      <Shoe x={78} y={221} />
      <Shoe x={122} y={221} flip />
      <Limb d="M28 132q-20 10-14 34" color="#ffb640" />
      <Glove x={14} y={178} turn={190} />
      <FoldBody look={[4, -3]} mouth="oh" />
      <Limb d="M172 130q20 18 44 8" color="#ffb640" />
    </g>
    {children}
    <Glove x={172} y={258} turn={50} />
  </Art>
);

/** It points to the right, and its middle is at 0, 0. */
export const Torch = () => (
  <>
    <path d="M-22-9h50v18h-50q-5 0-5-5v-8q0-5 5-5z" fill="url(#violet)" />
    <path d="M28-11l16-9v40l-16-9z" fill="url(#steel)" />
    <path d="M44-20h7v40h-7z" fill="#ffe0a3" />
    <path d="M4-9v-4h10v4" fill="url(#pink)" />
  </>
);

/** Glow hangs from the ceiling. He sleeps until somebody wakes him. */
export const HangingGlow = ({ awake, className }: ArtProps & { awake: boolean }) => (
  <Art box="0 0 120 170" className={className}>
    <path d="M60-30v66" strokeWidth={9} />
    <path d="M60-30v66" strokeWidth={4} stroke="#cbc2b3" />
    {awake && <path d="M6 106H-8M126 106h14M20 150l-10 10M100 150l10 10" stroke="#ffb640" strokeWidth={6} />}
    <path d="M44 34h32v12H44zM40 46h40v12H40z" fill="url(#steel)" />
    <path d="M60 56q42 0 42 48 0 44-42 44t-42-44q0-48 42-48z" fill={awake ? "url(#yellow)" : "#a89f90"} />
    <path d="M32 92q4-18 18-23" stroke="#fff" strokeWidth={6} strokeOpacity={awake ? 1 : 0.5} />
    {awake ? (
      <Face x={60} y={102} size={0.86} mouth="open" look={[-2, 2]} />
    ) : (
      <g transform="translate(60 102) scale(.86)">
        <path d="M-22 2q9 7 18 0M4 2q9 7 18 0" />
        <ellipse cy={20} rx={4.5} ry={5} fill={INK} />
      </g>
    )}
  </Art>
);

/* ---------- The shelf that came down ---------- */

export const FALL = "0 0 860 330";

/** One part of the picture that moves as a whole, around a point of its own. */
const Piece = ({ x, y, className, children }: ArtProps & { x: number; y: number; children: ReactNode }) => (
  <Art box={FALL} className={cn(layer, "transition-transform duration-700", className)} style={{ transformOrigin: `${x / 8.6}% ${y / 3.3}%` }}>
    {children}
  </Art>
);

const good = (kind: "browser" | "book" | "tiles", x: number, y: number, size: number) => (
  <g transform={`translate(${x - 110 * size} ${y - 184 * size}) scale(${size})`} strokeWidth={4.4}>
    <ProductShape kind={kind} />
  </g>
);

const DOWN = "ease-[cubic-bezier(0.5,0,0.75,0.6)]";
const UP = "on:ease-[cubic-bezier(0.3,1.5,0.5,1)]";

/** Bit, the shelf and three products. With `data-turn="on"` around it, the shelf hangs straight. */
export const FallenShelf = ({ fixing, className }: ArtProps & { fixing: boolean }) => (
  <div aria-hidden className={cn("relative aspect-[860/330]", className)}>
    <Art box={FALL} className={layer}>
      <path d="M10 318h840" strokeWidth={9} strokeOpacity={0.35} />
      {/* What is left on the wall: one bracket, and two holes where the other one was */}
      <path d="M300 128h22v58q0 8-8 8h-6q-8 0-8-8z" fill="url(#steel)" />
      <path d="M311 150v.1M311 174v.1M690 150v.1M690 174v.1" strokeWidth={6} />
      <path d="M700 142l14-8M702 180l16 8M678 184l-10 10" stroke="#cbc2b3" />
    </Art>
    <Piece x={690} y={160} className={cn("translate-x-[4%] translate-y-[41%] rotate-[82deg] on:translate-0 on:rotate-0", DOWN, UP)}>
      <path d="M679 128h22v58q0 8-8 8h-6q-8 0-8-8z" fill="url(#steel)" />
      <path d="M690 150v.1M690 174v.1" strokeWidth={6} />
    </Piece>
    <Piece x={311} y={120} className={cn("rotate-[19deg] on:rotate-0", DOWN, UP)}>
      <path d="M262 110h478v19H262z" fill="#e9b878" />
      <path d="M290 119h60M400 120h90M540 119h40M620 120h80" strokeWidth={2} stroke="#c08f52" />
    </Piece>
    <Piece x={370} y={110} className={cn("translate-x-[7%] translate-y-[19%] rotate-[19deg] on:translate-0 on:rotate-0", DOWN, UP)}>
      {good("tiles", 370, 109, 0.56)}
    </Piece>
    <Piece x={500} y={60} className={cn("translate-x-[4.5%] translate-y-[53%] rotate-[-24deg] delay-75 on:translate-0 on:rotate-0 on:delay-0", DOWN, UP)}>
      {good("book", 500, 109, 0.56)}
    </Piece>
    <Piece x={630} y={60} className={cn("translate-x-[13%] translate-y-[52%] rotate-[33deg] delay-100 on:translate-0 on:rotate-0 on:delay-0", DOWN, UP)}>
      {good("browser", 630, 109, 0.56)}
    </Piece>
    {/* Bit: first a fright, then the hammer */}
    <Art box={FALL} className={cn(layer, fixing && "animate-[hop_500ms_ease-in-out_infinite]")}>
      <g transform="translate(20 122) scale(.88)">
        <Limb d="M84 168v40M124 168v40" color="#8f8bc8" />
        <Shoe x={82} y={215} color="url(#pink)" />
        <Shoe x={126} y={215} flip color="url(#pink)" />
        <Limb d="M38 118q-26 0-14-34" color="#8f8bc8" />
        <Glove x={24} y={74} flip />
        <BitCase look={[4, -1]} mouth={fixing ? "open" : "oh"} />
      </g>
    </Art>
    <Art moves box={FALL} className={cn(layer, "origin-[20.5%_70%] transition-[rotate] duration-300", fixing ? "animate-[knock_420ms_ease-in-out_infinite]" : "rotate-[58deg]")}>
      <Limb d="M168 220q26 2 38-28" color="#8f8bc8" />
      <path d="M200 206l22-78" strokeWidth={15} />
      <path d="M200 206l22-78" strokeWidth={9} stroke="#e9b878" />
      <path d="M196 106l56 16-7 24-56-16z" fill="url(#steel)" />
      <Glove x={206} y={188} turn={16} />
    </Art>
  </div>
);

/* ---------- A box on its way ---------- */

const RUN = "0 0 240 210";
const stride = (wait: string, origin: string) => ({ transformOrigin: origin, animation: `stride .3s ${wait} ease-in-out infinite alternate` });

/** A parcel that runs. Its arms and legs swing as whole pictures, and the road goes the other way. */
export const RunningBox = ({ className }: ArtProps) => (
  <div aria-hidden className={cn("relative", className)}>
    <div className="relative aspect-[240/210]">
      <Art box={RUN} className={layer} style={stride("-.3s", "46% 68%")}>
        <Limb d="M112 142l-4 44" color="#ffb640" />
        <Shoe x={114} y={194} flip />
      </Art>
      <Art box={RUN} className={layer} style={stride("0s", "72% 50%")}>
        <Limb d="M176 104q22 10 14 34" color="#ffb640" />
        <Glove x={188} y={146} turn={170} flip />
      </Art>
      <div className={layer} style={{ animation: "bounce-along .3s ease-in-out infinite alternate" }}>
        <Art box={RUN} className={layer}>
          <g transform="rotate(5 124 90)">
            <path d="M62 34h124v112H62z" fill="#e9b878" />
            <path d="M62 34l12-16h100l12 16z" fill="#d9a866" />
            <path d="M112 18h24l2 46h-28z" fill={CREAM} />
            <path d="M70 128h22M70 118h14" strokeWidth={4} strokeOpacity={0.5} />
            <Face x={130} y={90} mouth="open" look={[4, 0]} />
          </g>
        </Art>
      </div>
      <Art box={RUN} className={layer} style={stride("0s", "56% 68%")}>
        <Limb d="M136 144l-4 42" color="#ffb640" />
        <Shoe x={138} y={194} flip />
      </Art>
      <Art box={RUN} className={layer} style={stride("-.3s", "28% 50%")}>
        <Limb d="M70 106q-20 14-10 34" color="#ffb640" />
        <Glove x={62} y={148} turn={170} />
      </Art>
    </div>
    <div className="overflow-hidden mask-[linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)]">
      <svg viewBox="0 0 480 12" className="block w-[200%] animate-[road_.9s_linear_infinite]" fill="none" stroke="#8d8579" strokeWidth={6} strokeLinecap="round">
        <path d="M10 6h46M84 6h14M130 6h70M250 6h46M324 6h14M370 6h70" />
      </svg>
    </div>
  </div>
);

/* ---------- The rope ---------- */

const DOOR = "0 0 420 250";

/** Bit behind the rope: this room belongs to somebody else. Only the arm that waves is a picture of its own. */
export const BitAtRope = ({ className }: ArtProps) => (
  <div aria-hidden className={cn("relative aspect-[420/250]", className)}>
    <Art box={DOOR} className={cn(layer, "origin-[66%_53%] animate-[wave_1.8s_ease-in-out_infinite]")}>
      <g transform="translate(105 20)">
        <Limb d="M172 112q26-2 24-38" color="#8f8bc8" />
        <Glove x={197} y={62} />
      </g>
    </Art>
    <Art box={DOOR} className={layer}>
      <g transform="translate(105 20)">
        <Limb d="M84 168v36M124 168v36" color="#8f8bc8" />
        <Shoe x={82} y={210} color="url(#pink)" />
        <Shoe x={126} y={210} flip color="url(#pink)" />
        <Limb d="M38 112q-26 6-24 34" color="#8f8bc8" />
        <Glove x={14} y={156} turn={190} />
        <BitCase look={[0, 1]} mouth="smile" />
      </g>
      {[52, 368].map((x) => (
        <g key={x}>
          <path d={`M${x - 26} 238q0-14 26-14t26 14z`} fill="url(#yellow)" />
          <path d={`M${x} 224V120`} strokeWidth={17} strokeLinecap="butt" />
          <path d={`M${x} 224V120`} strokeWidth={11} stroke="#ffc85c" strokeLinecap="butt" />
          <circle cx={x} cy={108} r={14} fill="url(#yellow)" />
        </g>
      ))}
      <path d="M56 136q154 96 308 0" strokeWidth={21} />
      <path d="M56 136q154 96 308 0" strokeWidth={15} stroke="#ef7f9f" />
      <path d="M70 140q140 80 280 0" strokeWidth={3} stroke="#fff" strokeOpacity={0.5} />
    </Art>
  </div>
);
