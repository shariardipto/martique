import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Palm } from "./beach";
import { Art, CREAM, Face, INK, Limb, SAND, type ArtProps } from "./kit";

/*
 * Four little stands on the beach. What stands on their counters moves when it is their turn (`on:`, see features/home/turns.tsx).
 * Every part that moves is a picture of its own on top of the stand. Moving something inside a drawing would paint all of it again and again.
 */

const WOOD = "#e9b878";
const BOX = "0 -20 320 460";

/** One layer of a stand. With a point (x, y) it moves, and turns around that point. Distances are in percent of the drawing. */
const Part = ({ x, y, className, children }: ArtProps & { x?: number; y?: number; children: ReactNode }) => (
  <Art
    box={BOX}
    className={cn("absolute inset-0 w-full", x !== undefined && "transition-transform duration-500 ease-[cubic-bezier(0.3,1.8,0.5,1)]", className)}
    style={x !== undefined && y !== undefined ? { transformOrigin: `${x / 3.2}% ${(y + 20) / 4.6}%` } : undefined}
  >
    {children}
  </Art>
);

interface StandProps extends ArtProps {
  paint: string;
  stripe: string;
  room: string;
  sign: string;
  children: ReactNode;
}

/** A wooden stand with a striped awning. The counter is at 296, and things on it may stick out over the awning. */
const Stand = ({ paint, stripe, room, sign, children, className }: StandProps) => (
  <div aria-hidden className={cn("relative", className)}>
    <Art box={BOX} className="w-full">
      <path d="M-10 428q18-22 82-22 88-12 170 0 68-2 88 22 4 11-14 11H4q-18 0-14-11z" fill="#ecdcb9" />
      <path d="M52 370h24v44H52zM244 370h24v44h-24z" fill={WOOD} />
      <path d="M160 24V-6" strokeWidth={7} />
      <circle cx={160} cy={-10} r={6} fill="url(#yellow)" />
      <path d="M160-14l46 12-46 14z" fill={stripe} className="sm:hidden" />
      <path d="M150 18q10-8 20 0L286 104H34z" fill={paint} />
      <path d="M42 112h236v190H42z" fill={room} />
      <path d="M42 204h236" strokeWidth={2} strokeOpacity={0.25} />
      <path d="M42 300h236v76H42z" fill={paint} />
      <path d="M81 318v58M121 318v58M160 318v58M199 318v58M239 318v58" strokeWidth={2.5} />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M${20 + i * 40} 146L${(40 + (i * 240) / 7).toFixed(1)} 104h34.3L${60 + i * 40} 146q0 19-20 19t-20-19z`} fill={i % 2 ? CREAM : stripe} />
      ))}
      <path d="M30 104h260" strokeWidth={6} />
      <rect x={12} y={297} width={296} height={20} rx={9} fill={WOOD} />
    </Art>
    <Part x={160} y={68} className="on:scale-120">
      <circle cx={160} cy={68} r={22} className="fill-[#fff8ec] on:fill-[#ffc85c]" />
      <path d={sign} strokeWidth={4} />
    </Part>
    {children}
  </div>
);

/** A safe that shows the receipt once the money is really there. */
export const SafeStand = ({ className }: ArtProps) => (
  <Stand className={className} paint="url(#green)" stripe="#b7cf4a" room="#f1f4cd" sign="M151 66v-6a9 9 0 0 1 18 0v6M146 66h28v18h-28zM160 73v4">
    <Part x={186} y={262} className="rotate-12 on:-rotate-6">
      <Limb d="M180 264q22 12 38-8" color="#8fb2dd" width={10} />
      <path d="M204 184h62v80l-10.300-7-10.300 7-10.400-7-10.300 7-10.300-7-10.400 7z" fill={CREAM} />
      <text x={235} y={211} textAnchor="middle" fontSize={23} fill={INK} stroke="none" className="font-groovy">
        Paid
      </text>
      <circle cx={235} cy={234} r={13} fill="#a9c43f" />
      <path d="M228 234l5 6 9-11" strokeWidth={4} />
      <circle cx={214} cy={258} r={9} fill="#8fb2dd" />
    </Part>
    <Part>
      <path d="M78 286h22v11H78zM154 286h22v11h-22z" fill="url(#slate)" />
      <rect x={62} y={184} width={130} height={106} rx={18} fill="url(#blue)" />
      <rect x={76} y={197} width={102} height={80} rx={12} fill="#dbe8f7" />
      <path d="M62 214h-6v14h6M62 246h-6v14h6" fill="url(#slate)" />
      <Face x={127} y={228} size={0.9} look={[3, 0]} />
    </Part>
    <Part x={96} y={262} className="on:rotate-[270deg]">
      <circle cx={96} cy={262} r={13} fill="url(#yellow)" />
      <path d="M96 249v26M83 262h26" />
    </Part>
  </Stand>
);

/** A toaster: the file jumps out as soon as it is ready. */
export const ToasterStand = ({ file, className }: ArtProps & { file: string }) => (
  <Stand className={className} paint="url(#violet)" stripe="#a19ed8" room="#e9e7f7" sign="M160 55v25M149 70l11 11 11-11">
    <Part x={160} y={222} className="translate-y-[5.2%] on:-translate-y-[7.8%]">
      <path d="M132 178h44l18 18v64h-62z" fill={CREAM} />
      <path d="M176 178v18h18z" fill="#e2d8c3" />
      <path d="M150 188v14M144 197l6 6 6-6" />
      <text x={163} y={231} textAnchor="middle" fontSize={24} fill={INK} stroke="none" className="font-groovy">
        {file}
      </text>
    </Part>
    <Part x={160} y={222} className="scale-75 opacity-0 on:scale-100 on:opacity-100">
      <path d="M112 196l-14-10M106 212l-17-2M212 196l14-10M218 212l17-2" />
    </Part>
    <Part x={239} y={268} className="on:-translate-y-[5.2%]">
      <path d="M230 262h-6v12h6z" fill={INK} />
      <rect x={226} y={262} width={26} height={12} rx={6} fill="url(#yellow)" />
    </Part>
    <Part>
      <path d="M66 232l12-34 14-4" strokeWidth={6} />
      <path d="M44 236h46l-6 60H50z" fill="url(#green)" />
      <path d="M47 254h40" />
      <path d="M110 288h22v9h-22zM192 288h22v9h-22z" fill="url(#slate)" />
      <path d="M94 290v-40q0-28 28-28h80q28 0 28 28v40z" fill="url(#orange)" />
      <path d="M124 222h76" strokeWidth={8} />
      <path d="M106 246q2-10 12-12" stroke="#fff" strokeWidth={7} />
      <Face x={162} y={254} size={0.85} look={[0, -3]} mouth="open" />
    </Part>
  </Stand>
);

const at = (r: number, turn: number) => {
  const a = (turn * Math.PI) / 180;
  return `${(116 + r * Math.cos(a)).toFixed(1)} ${(236 + r * Math.sin(a)).toFixed(1)}`;
};
const slice = (r: number, from: number, to: number) => `M116 236L${at(r, from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(r, to)}z`;

const Melon = ({ from, to }: { from: number; to: number }) => (
  <>
    <path d={slice(60, from, to)} fill="url(#green)" />
    <path d={slice(51, from, to)} fill={CREAM} stroke="none" />
    <path d={slice(46, from, to)} fill="#ff8b86" strokeWidth={2.5} />
  </>
);

/** A melon cut to scale: the piece for the shop is one tenth of it. */
export const MelonStand = ({ className }: ArtProps) => (
  <Stand className={className} paint="url(#orange)" stripe="#ff9a68" room="#ffecd6" sign="M160 82q-19-13-15-24 6-9 15 1 9-10 15-1 4 11-15 24z">
    <Part>
      {[288, 279, 270].map((y) => (
        <g key={y}>
          <path d={`M214 ${y}v6q0 7 24 7t24-7v-6`} fill="#ffb640" />
          <ellipse cx={238} cy={y} rx={24} ry={7} fill="#ffe1a3" />
        </g>
      ))}
      <Melon from={18} to={342} />
      <path d={`M${at(37, 180)}v5M${at(39, 212)}v5M${at(39, 262)}v4M${at(39, 312)}v5`} strokeWidth={5} />
      <Face x={105} y={217} size={0.76} look={[3, 0]} />
      <text x={114} y={267} textAnchor="middle" fontSize={24} fill={INK} stroke="none" className="font-groovy">
        90%
      </text>
    </Part>
    <Part x={160} y={236} className="translate-x-[1.9%] on:translate-x-[8.8%] on:-translate-y-[0.9%]">
      <path d="M160 232L176 186" strokeWidth={5} />
      <path d="M178 170h54l-8 13 8 13h-57z" fill={CREAM} />
      <text x={200} y={190} textAnchor="middle" fontSize={18} fill={INK} stroke="none" className="font-groovy">
        10%
      </text>
      <Melon from={-18} to={18} />
      <path d={`M${at(33, -3)}v5`} strokeWidth={5} />
    </Part>
  </Stand>
);

/** A magnifying glass that reads the label of a real product. */
export const LabelStand = ({ file, sold, rating, className }: ArtProps & { file: string; sold: number; rating: string }) => (
  <Stand className={className} paint="url(#pink)" stripe="#eca3bd" room="#fdeaf0" sign="M160 66v17M160 53v.1">
    <Part x={108} y={296} className="-rotate-3 on:rotate-0">
      <path d="M52 176h112v121H52z" fill={CREAM} />
      <path d="M52 176h112v18H52z" fill="url(#violet)" />
      <path d="M52 228h112M52 262h112" strokeWidth={2} />
      <g fontSize={16} fill={INK} stroke="none" className="font-medium">
        {[
          ["File", file],
          ["Sold", sold],
          ["Rated", rating],
        ].map(([name, value], i) => (
          <g key={name}>
            <text x={61} y={217 + i * 34}>
              {name}
            </text>
            <text x={155} y={218 + i * 34} textAnchor="end" fontSize={19} className="font-bold">
              {value}
            </text>
          </g>
        ))}
      </g>
    </Part>
    <Part x={232} y={296} className="rotate-6 on:-rotate-12">
      <Limb d="M226 266q-26 8-36-14" color="#a19ed8" width={9} />
      <Limb d="M238 266q24 4 28-14" color="#a19ed8" width={9} />
      <rect x={222} y={250} width={20} height={48} rx={9} fill={WOOD} />
      <circle cx={232} cy={214} r={41} fill="url(#violet)" />
      <circle cx={232} cy={214} r={31} fill="#e2f1fa" />
      <Face x={232} y={208} size={0.78} look={[-4, 3]} />
      <path d="M210 200q4-10 13-13" stroke="#fff" strokeWidth={5} />
    </Part>
  </Stand>
);

/** The end of the day behind the stands, in shades of sand. What it shows stands between two of them. */
export const Evening = (props: ArtProps) => (
  <Art box="0 0 1440 425" {...props}>
    <g stroke="#b9ae9c">
      <circle cx={720} cy={164} r={70} fill="#f1e8d8" />
      <path d="M654 176h132M660 194h120M672 212h96" />
      <path d="M560 84q12-14 24 0 12-14 24 0M856 58q10-12 20 0 10-12 20 0M1110 18q12-14 24 0 12-14 24 0" />
      <path d="M-760 300q240-50 520 0 300 30 560-10 260-40 520 6 260 34 560-8 300-40 620 10 120 10 240 0V430H-760z" fill="#ece2cf" />
      <path d="M392 396V96" strokeWidth={7} />
      <path d="M290 150q12-74 102-80 90 6 102 80-18-14-34 0-16-14-34 0-16-14-34 0-16-14-34 0-16-14-34 0-16-14-34 0z" fill="#e2d8c3" />
      <path d="M358 150q0-60 34-80 34 20 34 80-16-14-34 0-18-14-34 0z" fill="#cfc4af" />
      <path d="M1010 392q-18-150 14-276 32 126 14 276zM1066 392q-12-120 16-222 28 102 12 222z" fill="#e2d8c3" />
      <path d="M1024 120v272M1080 176v216" />
      <Palm x={42} y={392} size={1.15} />
      <Palm x={1398} y={396} size={1.25} flip />
      <Palm x={-230} y={388} size={1} flip />
      <Palm x={1660} y={390} size={1.05} />
    </g>
    <path d="M-760 392q260-34 540-8 300 24 560-2 240-24 480 4 260 24 520-4 280-26 860 10v120H-760z" fill={SAND} stroke="none" />
    <path d="M-760 392q260-34 540-8 300 24 560-2 240-24 480 4 260 24 520-4 280-26 860 10" stroke="#b9ae9c" />
  </Art>
);
