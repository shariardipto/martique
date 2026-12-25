"use client";

/*
 * The train that carries the product types. Engine, wagons and the last car stand on the same rail: y = 369 of 372.
 * Every wagon has a name plate of 216 by 54 at x = 62, y = 233. The name itself is text on the page, not part of the drawing.
 */

import type { ReactNode } from "react";
import { STROKE } from "@/components/brand/logo";
import type { ObjectKind } from "@/lib/catalog";
import { Plume } from "./factory";
import { Art, Claw, CREAM, Glove, Hose, INK, Limb, own, type ArtProps } from "./kit";
import { ProductShape } from "./objects";
import { BitBody, FoldBody, GlowBulb, TubeHead } from "./people";

export type Tone = "pink" | "orange" | "yellow" | "green" | "blue" | "violet";

/** The frame around the name has a colour that stands out from the wagon. */
const frames: Record<Tone, Tone> = { pink: "yellow", orange: "violet", yellow: "pink", green: "orange", blue: "yellow", violet: "orange" };

/** Turns when the train rolls. */
const Wheel = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g className="wheel" data-r={r}>
    <circle cx={x} cy={y} r={r} fill="url(#steel)" />
    <circle cx={x} cy={y} r={r * 0.68} fill="url(#cream)" />
    {[0, 60, 120].map((turn) => (
      <path key={turn} d={`M${x - r * 0.68} ${y}h${r * 1.36}`} transform={`rotate(${turn} ${x} ${y})`} strokeWidth={2.6} />
    ))}
    <circle cx={x} cy={y} r={r * 0.24} fill="url(#orange)" />
  </g>
);

/* ---------- The engine ---------- */

export const Engine = (props: ArtProps) => (
  <Art box="0 0 306 372" {...props}>
    <g style={own("chuff .7s ease-in-out infinite")}>
      <Plume x={112} y={104} size={0.86} />
      {/* chimney and dome */}
      <path d="M88 186l-12-52h56l-12 52z" fill="url(#violet)" />
      <rect x={68} y={120} width={72} height={18} rx={7} fill="url(#orange)" />
      <path d="M138 188v-10q0-20 17-20t17 20v10z" fill="url(#steel)" />
      {/* the cab */}
      <path d="M180 140h112v172H180z" fill="url(#pink)" />
      <path d="M194 156h76q8 0 8 8v52h-84z" fill="#cfe3f5" />
      <clipPath id="cab">
        <path d="M195 90h82v125h-82z" />
      </clipPath>
      <g clipPath="url(#cab)">
        <g transform="translate(236 192) scale(.56) translate(-100 -92)" strokeWidth={4}>
          <GlowBulb look={[-4, 1]} />
        </g>
      </g>
      <path d="M194 156h76q8 0 8 8v52h-84z" />
      <path d="M186 216h100" strokeWidth={9} />
      <rect x={164} y={116} width={142} height={24} rx={10} fill="url(#orange)" />
      <path d="M182 124h44" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} />
      <circle cx={236} cy={260} r={27} fill="url(#cream)" />
      <path transform="translate(236 260) scale(.36) translate(-55.5 -50)" d={STROKE} fill={INK} stroke="none" />
      {/* the boiler */}
      <path d="M180 182H96q-68 0-68 64t68 64h84z" fill="url(#yellow)" />
      <path d="M52 204q14-12 40-12h22" stroke="#fff" strokeOpacity={0.8} strokeWidth={6} />
      <path d="M146 183v126M162 183v126" strokeWidth={2.4} />
      <g transform="translate(92 236) scale(1.16)">
        <EngineFace />
      </g>
    </g>
    <path d="M34 312L-2 350h62v-38z" fill="url(#orange)" />
    <path d="M22 326v24M40 316v34" strokeWidth={2.4} />
    <rect x={24} y={300} width={276} height={22} rx={7} fill="url(#violet)" />
    <path d="M298 318h20" strokeWidth={9} />
    <Wheel x={96} y={341} r={28} />
    <Wheel x={164} y={341} r={28} />
    <Wheel x={246} y={333} r={36} />
    <g className="rod" style={{ transform: "translate(12px, 0px)" }}>
      <path d="M96 341h68" strokeWidth={13} />
      <path d="M96 341h68" stroke="#efe8db" strokeWidth={6.5} />
      <circle cx={96} cy={341} r={4} fill={INK} stroke="none" />
      <circle cx={164} cy={341} r={4} fill={INK} stroke="none" />
    </g>
  </Art>
);

const EngineFace = () => (
  <>
    <g className="blink">
      {[-14, 14].map((x) => (
        <g key={x}>
          <ellipse cx={x} rx={10} ry={13} fill="#fff" />
          <ellipse cx={x - 3.5} cy={1} rx={5.6} ry={8} fill={INK} stroke="none" />
          <circle cx={x - 1.6} cy={-2.5} r={2} fill="#fff" stroke="none" />
        </g>
      ))}
    </g>
    <path d="M-23-20q6-6 13-3M10-23q7-3 13 3" />
    <path d="M-16 20h32q-1 19-16 19t-16-19z" fill={INK} />
    <path d="M-8 34q8-7 16 0-8 6-16 0z" fill="#ff7d8f" stroke="none" />
    <ellipse cx={-31} cy={17} rx={6} ry={4.5} fill="#ff7d8f" fillOpacity={0.7} stroke="none" />
    <ellipse cx={31} cy={17} rx={6} ry={4.5} fill="#ff7d8f" fillOpacity={0.7} stroke="none" />
  </>
);

/* ---------- What the wagons carry ---------- */

const Flag = ({ x, y, tall, tone }: { x: number; y: number; tall: number; tone: Tone }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0V${-tall}`} strokeWidth={8} />
    <path d={`M0 0V${-tall}`} strokeWidth={2.6} stroke="#cbc2b3" />
    <circle cy={-tall - 4} r={5.5} fill="url(#yellow)" />
    <g transform={`translate(4 ${6 - tall})`}>
      <path style={own("flap 2.2s ease-in-out infinite", "0% 50%")} d="M0 0q18-9 36 0t36-1l-13 16 15 15q-20 8-38 0T0 31z" fill={`url(#${tone})`} />
    </g>
  </g>
);

const Crate = ({ x, y, tone }: { x: number; y: number; tone: Tone }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={76} height={64} rx={6} fill={`url(#${tone})`} />
    <path d="M12 12h52v40H12zM12 12l52 40M64 12L12 52" strokeWidth={2.6} />
  </g>
);

/** The rider or the luggage next to each kind of product. The wagon hides everything below y = 190. */
const company: Record<ObjectKind, ReactNode> = {
  browser: (
    <g transform="translate(214 90) scale(.6)" strokeWidth={4}>
      <g style={own("wave 1.8s ease-in-out infinite", "10% 95%")}>
        <Limb d="M172 128q22-10 20-42" color="#ffb640" />
        <Glove x={192} y={74} />
      </g>
      <FoldBody mouth="open" look={[-3, 1]} />
    </g>
  ),
  tiles: (
    <>
      <Flag x={254} y={210} tall={150} tone="violet" />
      <Crate x={222} y={146} tone="yellow" />
    </>
  ),
  book: (
    <g transform="translate(202 78) scale(.84)" strokeWidth={3.4}>
      <g stroke="#ffb640" strokeWidth={6} style={own("twinkle 2.6s ease-in-out infinite")}>
        <path d="M100 6v12M38 30l9 9M162 30l-9 9" />
      </g>
      <GlowBulb look={[-4, 2]} />
    </g>
  ),
  poster: (
    <>
      <path d="M258 158l26-92" strokeWidth={15} />
      <path d="M258 158l26-92" strokeWidth={9} stroke="#ffb35c" />
      <g transform="translate(284 66) rotate(16)">
        <path d="M-13 0h26v-20h-26z" fill="url(#steel)" />
        <path d="M-13-20h26q2-26-10-40-2 10-8 12-10 8-8 28z" fill="url(#pink)" />
      </g>
      <path d="M220 148h88l-8 76h-72z" fill="url(#steel)" />
      <ellipse cx={264} cy={148} rx={44} ry={11} fill="url(#pink)" />
      <path d="M220 150q2 34 12 34t10-14q0-9 7-9t7 9q0 27 9 27t9-27" fill="url(#pink)" />
    </>
  ),
  frame: (
    <>
      <g style={own("sway 5s ease-in-out infinite", "50% 100%")}>
        <path d="M232 150l-10-78h20l10 78z" fill="url(#green)" />
        <path d="M222 72l6-24 14 24z" fill="url(#cream)" />
      </g>
      <path d="M252 150V52h22v98z" fill="url(#orange)" />
      <path d="M252 52l11-26 11 26z" fill="url(#cream)" />
      <path d="M259 36l4-10 4 10z" fill={INK} />
      <g style={own("sway 6s -2s ease-in-out infinite", "50% 100%")}>
        <path d="M284 150l4-70h12l-4 70z" fill="url(#yellow)" />
        <path d="M288 80q-6-20 8-34 12 14 4 34z" fill="url(#blue)" />
      </g>
      <path d="M218 138h92l-8 86h-76z" fill="url(#violet)" />
      <path d="M220 158h88" stroke={CREAM} strokeWidth={7} />
    </>
  ),
  brackets: (
    <g transform="translate(212 78) scale(.66)" strokeWidth={4}>
      <BitBody look={[-4, 1]} />
    </g>
  ),
  slides: (
    <>
      <path d="M270 122q-8-28 4-46" strokeWidth={5} />
      <path d="M266 62l16-10q9 7 7 18l-14 9z" fill="url(#pink)" />
      <path d="M226 118h84l9 16H217z" fill="url(#cream)" />
      <path d="M232 134h72v90h-72z" fill="url(#orange)" />
      <circle cx={268} cy={170} r={18} fill="url(#cream)" />
      <path d="M262 161l15 9-15 9z" fill={INK} />
    </>
  ),
};

/* ---------- The wagons ---------- */

/** Three shapes of wagon take turns. */
const bodies = [
  <g key="tub">
    <path d="M6 196h328l-20 96q-3 14-17 14H43q-14 0-17-14z" />
    <path d="M14 230h26M21 262h16M300 230h26M303 262h16M70 214h34M196 214h60" strokeWidth={2.4} />
  </g>,
  <g key="chest">
    <rect x={10} y={196} width={320} height={110} rx={11} />
    <path d="M38 198v106M302 198v106" strokeWidth={2.4} />
    <path d="M24 226h.1M24 282h.1M316 226h.1M316 282h.1" strokeWidth={6} />
  </g>,
  <g key="cradle">
    <path d="M8 196h324v44q0 66-66 66H74q-66 0-66-66z" />
    <path d="M24 222v18q0 32 24 46M316 222v18q0 32-24 46" strokeWidth={2.4} />
  </g>,
];

const Undercarriage = () => (
  <>
    <rect x={20} y={302} width={300} height={20} rx={7} fill="url(#slate)" />
    <path d="M70 322h32l-6 14H76zM238 322h32l-6 14h-20z" fill="url(#steel)" />
    <Wheel x={86} y={342} r={27} />
    <Wheel x={254} y={342} r={27} />
  </>
);

const Plate = ({ tone }: { tone: Tone }) => (
  <>
    <rect x={54} y={225} width={232} height={70} rx={12} fill={`url(#${tone})`} />
    <rect x={62} y={233} width={216} height={54} rx={6} fill="url(#cream)" />
  </>
);

/** One product type on its wagon. `shape` picks the kind of wagon. */
export const Wagon = ({ kind, tone, shape, ...props }: ArtProps & { kind: ObjectKind; tone: Tone; shape: number }) => (
  <Art box="0 0 340 372" {...props}>
    <path d="M-20 318H26M314 318h46" strokeWidth={9} />
    <g transform="translate(0 -18)">{company[kind]}</g>
    <g className="origin-bottom transition-transform duration-300 ease-out [transform-box:fill-box] group-hover:-translate-y-2.5 group-hover:-rotate-3">
      <g transform="translate(10 24) scale(.94)">
        <ProductShape kind={kind} />
      </g>
    </g>
    <g fill={`url(#${tone})`}>{bodies[shape % bodies.length]}</g>
    <path d="M50 212h12" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} />
    <rect x={-3} y={182} width={346} height={18} rx={7} fill="url(#cream)" />
    <Undercarriage />
    <Plate tone={frames[tone]} />
  </Art>
);

/** The last car, where Tube waves goodbye. */
export const LastCar = (props: ArtProps) => (
  <Art box="0 0 340 372" {...props}>
    <path d="M-20 318H26" strokeWidth={9} />
    <Flag x={264} y={100} tall={74} tone="orange" />
    <path d="M128 62h84v36h-84z" fill="url(#yellow)" />
    <path d="M142 72h22v16h-22zM176 72h22v16h-22z" fill="#cfe3f5" />
    <rect x={116} y={48} width={108} height={16} rx={7} fill="url(#pink)" />
    <rect x={22} y={114} width={296} height={192} rx={12} fill="url(#pink)" />
    <path d="M42 118v184M298 118v184" strokeWidth={2.4} />
    <rect x={72} y={134} width={184} height={80} rx={11} fill="#cfe3f5" />
    <clipPath id="berth">
      <path d="M74 60h180v152H74z" />
    </clipPath>
    <g clipPath="url(#berth)">
      <g transform="translate(152 184) scale(.5) translate(-210 -120)" strokeWidth={5}>
        <TubeHead mouth="open" look={[3, 1]} />
      </g>
    </g>
    <rect x={72} y={134} width={184} height={80} rx={11} />
    <path d="M10 114q0-22 24-22h272q24 0 24 22v4q0 6-7 6H17q-7 0-7-6z" fill="url(#violet)" />
    <path d="M40 103h64" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} />
    <g transform="scale(.8)" strokeWidth={3.6}>
      <Hose d="M292 256c36 14 62 0 76-34" />
      <g style={own("wave 1.6s ease-in-out infinite", "20% 90%")}>
        <Claw x={372} y={212} turn={-76} color="url(#orange)" />
      </g>
    </g>
    <Undercarriage />
    <path d="M318 262h18" strokeWidth={6} />
    <rect x={326} y={246} width={22} height={32} rx={8} fill="url(#orange)" style={{ animation: "lamp 1.4s ease-in-out infinite" }} />
    <Plate tone="yellow" />
  </Art>
);

/* ---------- Behind the train ---------- */

const Tree = ({ x, y, size = 1, tall }: { x: number; y: number; size?: number; tall?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} strokeWidth={3 / size}>
    <path d="M0 6v-58" />
    {tall ? (
      <path d="M0-20q-30 0-28-54 2-58 28-92 26 34 28 92 2 54-28 54z" fill="#e4dac6" />
    ) : (
      <path d="M0-26q-30 6-42-14-10-22 8-36-8-28 16-38 8-26 30-18 24-4 26 22 22 12 12 38 14 20-6 36-16 16-44 10z" fill="#ddd2bc" />
    )}
    {!tall && <path d="M-22-60q6-14 18-16M8-92q12 0 16 10M10-50q12 0 18-10" strokeWidth={2.2 / size} />}
  </g>
);

const Bush = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <path
    transform={`translate(${x} ${y}) scale(${size})`}
    strokeWidth={3 / size}
    d="M-70 10q-24-14-14-36 10-18 30-14 2-28 30-30 14-26 40-12 28-8 34 18 28 0 30 26 24 12 10 38z"
    fill="#e7ddc9"
  />
);

/** The hills and the near bank begin and end at the same height, so the town can go on forever. */
const HILLS = "M0 384q150-100 310-24 160-120 360-20 170-90 350 6 170-120 380-8 190-100 340 0 90-46 160 46";
const BANK = "M0 414q170-22 330-2t340 4 360-14 350 10 340-10q100 14 180 12";

/** A quiet town on the other side of the water, drawn twice: a copy waits on the left, because the town slides to the right. */
export const Town = (props: ArtProps) => (
  <Art box="0 0 1900 560" {...props}>
    <g id="town" stroke="#b9ae9c" strokeWidth={3}>
      <path d={`${HILLS}h1V600H0z`} fill="#ece2cf" stroke="none" />
      <path d={HILLS} />
      <path
        d="M150 180q-28 0-24-24 6-18 28-14 10-26 42-20 24 6 24 28 28-2 26 18-4 14-22 12zM1500 120q-24 0-21-20 5-16 24-12 9-22 36-17 20 5 21 24 24-1 22 15-3 12-19 10zM880 214q-18 0-16-15 4-12 18-9 6-16 26-13 16 4 16 18 18-1 17 11-2 9-15 8z"
        fill="#f1e8d8"
      />
      {/* the grove on the left */}
      <Tree x={60} y={410} size={1.3} tall />
      <Tree x={132} y={420} size={1.5} />
      <Tree x={236} y={424} size={1.56} tall />
      <Tree x={318} y={420} size={1.25} />
      {/* two houses */}
      <path d="M424 430V300h104v130" fill="#e2d8c3" />
      <path d="M412 302l64-58 64 58z" fill="#cfc4af" />
      <path d="M446 326h22v28h-22zM486 326h22v28h-22zM446 376h22v28h-22zM486 376h22v54h-22z" fill="#f1e8d8" />
      <path d="M540 432v-78h140v78" fill="#ebe1cd" />
      <path d="M532 354h156l-18-34H550z" fill="#d6cab5" />
      <path d="M562 378h26v24h-26zM604 378h26v24h-26zM646 378h20v24h-20z" fill="#d8cdb8" />
      <Tree x={742} y={420} size={0.95} />
      <Tree x={800} y={424} size={0.86} tall />
      {/* the mill */}
      <path d="M934 430l16-150h48l16 150z" fill="#e2d8c3" />
      <path d="M944 280q0-32 30-32t30 32z" fill="#cfc4af" />
      <path d="M964 392h20v38h-20zM966 322h16v20h-16z" fill="#f1e8d8" />
      <g transform="rotate(16 974 276)">
        <path d="M974 276l-16-84h32zM974 276l84-16v32zM974 276l16 84h-32zM974 276l-84 16v-32z" fill="#f1e8d8" />
      </g>
      <circle cx={974} cy={276} r={7} fill="#cfc4af" />
      <Bush x={1090} y={428} />
      {/* the water tower */}
      <g transform="translate(1302 430) scale(.86) translate(-1302 -430)" strokeWidth={3.4}>
        <path d="M1206 430l24-228M1274 430l-8-228M1330 430l-8-228M1398 430l-24-228" strokeWidth={15} />
        <path d="M1206 430l24-228M1274 430l-8-228M1330 430l-8-228M1398 430l-24-228" strokeWidth={9} stroke="#e2d8c3" />
        <path d="M1222 300h160M1214 372h176M1224 300l166 72M1382 300l-168 72" strokeWidth={2.4} />
        <path d="M1212 74h180v112q0 20-20 20h-140q-20 0-20-20z" fill="#e2d8c3" />
        <path d="M1196 76l106-68 106 68z" fill="#cfc4af" />
        <path d="M1302 10v64" />
        <path transform="translate(1302 140) scale(1) translate(-55.500 -50)" d={STROKE} fill="#b9ae9c" stroke="none" />
      </g>
      <Tree x={1466} y={424} size={1.1} tall />
      {/* the chapel and the fort */}
      <path d="M1520 432V296h96v136" fill="#e2d8c3" />
      <path d="M1520 296q48-52 96 0zM1568 268v-40l32 11-32 11" fill="#cfc4af" />
      <path d="M1542 324h20v32h-20zM1578 324h20v32h-20zM1542 380h20v32h-20zM1578 380h20v32h-20z" fill="#f1e8d8" />
      <path d="M1636 432v-88l22-20 22 20 22-20 22 20 22-20 22 20v88" fill="#ebe1cd" />
      <path d="M1660 366h24v24h-24zM1716 366h24v24h-24z" fill="#d8cdb8" />
      <Bush x={1804} y={430} size={0.92} />
      {/* the near bank */}
      <path d={`${BANK}h1V760H0z`} fill="#e4dac6" stroke="none" />
      <path d={BANK} />
      <path d="M210 450h34M560 458h40M900 446h30M1160 456h36M1480 450h40M1700 460h28" strokeWidth={2.4} />
    </g>
    <use href="#town" x={-1900} />
  </Art>
);
