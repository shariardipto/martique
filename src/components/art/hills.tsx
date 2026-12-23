"use client";

/*
 * Three hills, one story: Fold finds a product, the machine takes one payment, and the file comes down on the other side.
 * Each hill is a drawing of 1440 by 450 with the next colour as its ground. Pipes at x = 28 and x = 1412 join them.
 */

import type { ObjectKind } from "@/lib/catalog";
import { Funnel, Gauge, Plume, Ring } from "./factory";
import { Art, CREAM, Face, Glove, INK, Limb, own, Pipe, SAND, Shoe, Star, type ArtProps } from "./kit";
import { ProductShape } from "./objects";
import { BitBody, FoldBody } from "./people";

const PINK = "#eca3bd";
const ORANGE = "#ffa679";

/** The ground. It has the colour of the scene below. */
const Ground = ({ color, flip }: { color: string; flip?: boolean }) => {
  const top = "M-10 422C180 434 330 404 520 372S900 338 1090 382s280 34 360 22";
  return (
    <g transform={flip ? "translate(1440 0) scale(-1 1)" : undefined}>
      <path d={`${top}V452H-10z`} fill={color} stroke="none" />
      <path d={top} />
    </g>
  );
};

const Puff = ({ x, y, size = 1, wait = 0 }: { x: number; y: number; size?: number; wait?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g style={own(`lean 9s ${-wait}s ease-in-out infinite`)}>
      <path transform={`scale(${size})`} strokeWidth={3 / size} fill="#fff" d="M-26 12q-15 1-14-12 1-11 13-10 3-14 17-12 12 2 13 13 14-1 14 11 0 11-14 11z" />
    </g>
  </g>
);

const Grass = ({ x, y, color = "url(#green)" }: { x: number; y: number; color?: string }) => (
  <path transform={`translate(${x} ${y})`} d="M-17 5q-1-14-9-22 13 3 17 14 0-16 7-27 8 12 7 27 5-11 17-14-8 9-8 22z" fill={color} />
);

/* ---------- 1. Find it ---------- */

/** A product that grows on the hill. Its stem starts at x, y. */
const Flower = ({ x, y, tall, kind, color, size = 1, wait = 0 }: { x: number; y: number; tall: number; kind: ObjectKind; color: string; size?: number; wait?: number }) => (
  <g transform={`translate(${x} ${y})`} className="group pointer-events-auto">
    <g style={own(`nod 6s ${-wait}s ease-in-out infinite`, "50% 100%")}>
      <Limb d={`M0 6Q${wait % 2 ? 10 : -10} ${-tall * 0.45} 0 ${-tall}`} color="#a3bb42" width={7} />
      <path d={`M1 ${-tall * 0.24}q8-26 42-24-6 28-42 24zM-1 ${-tall * 0.12}q-6-24-38-24 4 27 38 24z`} fill="url(#green)" />
      <g transform={`translate(0 ${-tall}) scale(${size})`}>
        <g className="origin-center transition-[scale] duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.6)] [transform-box:fill-box] group-hover:scale-116">
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse key={i} cy={-51} rx={21} ry={24} fill={color} transform={`rotate(${i * 40})`} />
          ))}
          <circle r={55} fill="url(#cream)" />
          <g transform="translate(-48 -46) scale(.44)" strokeWidth={5}>
            <ProductShape kind={kind} />
          </g>
        </g>
      </g>
    </g>
  </g>
);

/** Fold with a glass that makes a product bigger. Looks to the left; its feet are at 0, 0. */
const Seeker = () => (
  <g transform="scale(-1.22 1.22) translate(-100 -229)">
    <Limb d="M80 180v44M120 180v44" color="#ffb640" />
    <Shoe x={78} y={222} />
    <Shoe x={122} y={222} flip />
    <Limb d="M28 132q-22 16-8 38" color="#ffb640" />
    <Glove x={24} y={180} turn={150} />
    <FoldBody look={[5, -2]} mouth="open" />
    <Limb d="M172 134q22 30 56 12" color="#ffb640" />
    <g style={own("search 7s ease-in-out infinite", "0% 100%")}>
      <path d="M230 150l28-34" strokeWidth={20} />
      <path d="M230 150l28-34" strokeWidth={14} stroke="#8f8bc8" />
      <circle cx={294} cy={74} r={62} fill="url(#orange)" />
      <circle cx={294} cy={74} r={49} fill="#d9e9f7" />
      <clipPath id="lens">
        <circle cx={294} cy={74} r={47.5} />
      </clipPath>
      <g clipPath="url(#lens)">
        {/* Turned back, because Fold is mirrored. */}
        <g transform="translate(294 74) scale(-.45 .45) translate(-104 -100)" strokeWidth={4}>
          <ProductShape kind="book" />
        </g>
      </g>
      <path d="M251 76a43 43 0 0 1 10-28M337 72a43 43 0 0 1-12 32" stroke="#fff" strokeWidth={6} />
      <Glove x={230} y={150} turn={30} />
    </g>
  </g>
);

export const FindScene = (props: ArtProps) => (
  <Art box="0 0 1440 450" {...props}>
    <Puff x={300} y={92} size={1.5} wait={2} />
    <Puff x={1330} y={120} size={1.8} wait={5} />
    <g transform="translate(95 262)">
      <g style={own("post 3.6s ease-in infinite")}>
        <g transform="translate(-26 -24) scale(.25)" strokeWidth={8}>
          <ProductShape kind="book" />
        </g>
      </g>
    </g>
    <Ground color={PINK} />
    <Flower x={228} y={418} tall={104} kind="poster" color="url(#yellow)" size={0.86} wait={1} />
    <Flower x={356} y={402} tall={190} kind="browser" color="url(#pink)" wait={2} />
    <Flower x={484} y={381} tall={92} kind="slides" color="url(#blue)" size={0.9} wait={3} />
    <Flower x={600} y={362} tall={186} kind="tiles" color="url(#yellow)" wait={4} />
    <Flower x={747} y={350} tall={158} kind="book" color="url(#pink)" wait={0} />
    <Flower x={1232} y={410} tall={132} kind="frame" color="url(#orange)" size={0.94} wait={5} />
    <Flower x={1366} y={416} tall={84} kind="brackets" color="url(#yellow)" size={0.74} wait={2} />
    <Grass x={176} y={424} />
    <Grass x={424} y={392} />
    <Grass x={672} y={358} />
    <Grass x={1146} y={398} />
    <Grass x={1304} y={416} />
    <g transform="translate(1010 374)">
      <Seeker />
    </g>
    <Pipe d="M95 396v20a18 18 0 0 1-18 18H46a18 18 0 0 0-18 18v1" />
    <g transform="translate(95 330) scale(.72)">
      <Funnel x={0} y={0} turn={90} />
    </g>
  </Art>
);

/* ---------- 2. Pay once ---------- */

/** Things on a belt, one behind the other. They move on by one place and start again, so the row never ends. */
const Row = ({ from, count, gap, children }: { from: number; count: number; gap: number; children: React.ReactNode }) => (
  <g transform={`translate(${from} 296)`}>
    <g className="belt-row" style={{ "--gap": `${gap}px` } as React.CSSProperties}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${i * gap} 0)`}>
          {children}
        </g>
      ))}
    </g>
  </g>
);

const Parcel = () => (
  <g>
    <path d="M-44-66h88V-8q0 8-8 8h-72q-8 0-8-8z" fill="url(#orange)" />
    <path d="M-44-66h88l-9-13h-70z" fill="url(#yellow)" />
    <path d="M-10-79h20v26l-5-4-5 4-5-4-5 4z" fill="url(#cream)" />
    <path d="M0-42v22M-9-28l9 9 9-9M-13-10h26" strokeWidth={5} />
  </g>
);

/** A box that a pipe ends in. Things come out of it or go into it. */
const Hood = ({ x, ground, flip }: { x: number; ground: number; flip?: boolean }) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
    <path d={`M-34 318V${ground + 8}M34 318V${ground + 8}`} strokeWidth={15} />
    <path d={`M-34 318V${ground + 6}M34 318V${ground + 6}`} strokeWidth={9} stroke="#cbc2b3" />
    <rect x={-54} y={186} width={108} height={136} rx={16} fill="url(#violet)" />
    <path d="M-36 200h40" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} />
    <path d="M32 206h22v90H32q-8 0-8-8v-74q0-8 8-8z" fill={INK} />
    <Gauge x={-16} y={250} r={23} />
  </g>
);

const Coin = ({ x, sign, color }: { x: number; sign: string; color: string }) => (
  <g>
    <circle cx={x} cy={206} r={24} fill="url(#cream)" />
    <circle cx={x} cy={206} r={16.5} fill={color} />
    <text x={x} y={215} fontSize={25} fontWeight={700} textAnchor="middle" fill={INK} stroke="none" style={{ fontFamily: "var(--font-poppins), var(--font-taka), sans-serif" }}>
      {sign}
    </text>
  </g>
);

export const PayScene = (props: ArtProps) => (
  <Art box="0 0 1440 450" {...props}>
    <Puff x={400} y={96} size={1.7} wait={3} />
    <Puff x={1130} y={74} size={1.4} wait={6} />
    <Ground color={ORANGE} flip />
    {/* the belt */}
    {[262, 420, 1010, 1156].map((x, i) => (
      <g key={x}>
        <path d={`M${x} 316V${[404, 374, 393, 414][i]}`} strokeWidth={15} />
        <path d={`M${x} 316V${[402, 372, 391, 412][i]}`} strokeWidth={9} stroke="#cbc2b3" />
        <path d={`M${x - 17} ${[406, 376, 395, 416][i]}h34`} strokeWidth={8} />
      </g>
    ))}
    <rect x={150} y={296} width={1140} height={24} rx={12} fill="url(#slate)" />
    <path d="M166 308H1276" stroke={CREAM} strokeWidth={5} strokeDasharray="0.1 22" className="belt-run" />
    <Row from={140} count={3} gap={160}>
      <g transform="translate(-50 -88) scale(.48)" strokeWidth={5}>
        <ProductShape kind="book" />
      </g>
    </Row>
    <Row from={820} count={3} gap={160}>
      <Parcel />
    </Row>
    <Pipe d="M28-24V96a22 22 0 0 0 22 22h68a22 22 0 0 1 22 22v44" />
    <Ring x={140} y={182} upright size={44} />
    <Hood x={140} ground={412} />
    <Pipe d="M1350 250h40a22 22 0 0 1 22 22v182" />
    <Ring x={1358} y={250} size={44} />
    <Hood x={1300} ground={424} flip />
    <Grass x={330} y={390} color="url(#yellow)" />
    <Grass x={1090} y={404} color="url(#yellow)" />
    <Grass x={530} y={358} color="url(#yellow)" />

    {/* the machine */}
    <path d="M606 92V60" strokeWidth={25} />
    <path d="M606 118V58" strokeWidth={19} stroke="#cbc2b3" strokeLinecap="butt" />
    <g style={own("sway 3.4s ease-in-out infinite", "100% 100%")}>
      <Plume x={598} y={38} size={0.44} flip calm />
    </g>
    <Ring x={606} y={56} upright size={38} />
    <path d="M622 318h54v38h-54zM764 318h54v42h-54z" fill="url(#slate)" />
    <path d="M610 358h78M752 362h78" strokeWidth={8} />
    <path d="M845 118h22q20 0 20-20V74" strokeWidth={17} />
    <path d="M845 118h22q20 0 20-20V74" strokeWidth={11} stroke="#cbc2b3" />
    <g style={own("sway 3s ease-in-out infinite", "50% 100%")}>
      <circle cx={887} cy={46} r={38} fill="url(#green)" />
      <path d="M869 47l13 14 24-29" strokeWidth={9} />
    </g>
    <rect x={566} y={92} width={308} height={232} rx={34} fill="url(#yellow)" />
    <path d="M590 116q4-10 16-10h56" stroke="#fff" strokeOpacity={0.75} strokeWidth={6} />
    {[560, 852].map((x) => (
      <rect key={x} x={x} y={198} width={28} height={102} rx={9} fill={INK} />
    ))}
    <path d="M604 262h232" strokeWidth={2.4} />
    {[620, 640, 660, 780, 800, 820].map((x) => (
      <path key={x} d={`M${x} 278v24`} strokeWidth={6} />
    ))}
    <rect x={688} y={274} width={64} height={32} rx={8} fill={INK} />
    <path d="M700 290h40" stroke="#cbdc5d" strokeWidth={6} strokeDasharray="0.1 13" className="belt-run" />
    <rect x={672} y={112} width={96} height={16} rx={8} fill={INK} />
    <clipPath id="till">
      <path d="M640-60h160V121H640z" />
    </clipPath>
    <g clipPath="url(#till)">
      <g style={own("card 3.4s ease-in-out infinite")}>
        <path d="M682 22q0-9 9-9h58q9 0 9 9v106h-76z" fill="url(#violet)" />
        <path d="M682 42h76v17h-76z" fill={INK} />
        <rect x={692} y={72} width={22} height={17} rx={3} fill="url(#yellow)" />
      </g>
    </g>
    <Coin x={620} sign="৳" color="url(#green)" />
    <Coin x={820} sign="$" color="url(#pink)" />
    <Face x={720} y={184} size={1.3} mouth="open" look={[-3, 2]} />
  </Art>
);

/* ---------- 3. Download it ---------- */

/** A parcel on a parachute. The top of the parachute is at 0, 0. */
const Chute = ({ tone = "violet" }: { tone?: "violet" | "pink" | "blue" }) => (
  <g transform="translate(-160 -14)">
    <path d="M40 128l88 116M118 134l30 108M202 134l-30 108M280 128l-88 116" strokeWidth={2.6} />
    <path d="M22 130Q26 14 160 14t138 116q-20-20-46 0-24-22-50 4-22-22-42 0-20-22-42 0-26-26-50-4-26-20-46 0z" fill={`url(#${tone})`} />
    <path d="M118 134Q112 50 160 14q48 36 42 120-22-22-42 0-20-22-42 0z" fill="url(#cream)" />
    <path d="M68 130Q80 44 160 14M252 130Q240 44 160 14" />
    <g transform="translate(160 336) scale(1.42)" strokeWidth={2.4}>
      <Parcel />
    </g>
  </g>
);

const Falling = ({ x, y, size, tone, wait }: { x: number; y: number; size: number; tone?: "violet" | "pink" | "blue"; wait: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g style={{ animation: `sink 7s ${-wait}s ease-in-out infinite` }}>
      <g style={{ animation: `swing 5s ${-wait * 0.7}s ease-in-out infinite` }}>
        <g transform={`scale(${size})`} strokeWidth={3 / Math.max(size, 0.6)}>
          <Chute tone={tone} />
        </g>
      </g>
    </g>
  </g>
);

export const FileScene = (props: ArtProps) => (
  <Art box="0 0 1440 450" {...props}>
    <Puff x={190} y={190} size={1.9} wait={1} />
    <Puff x={1300} y={280} size={1.6} wait={4} />
    <Falling x={340} y={26} size={0.44} tone="blue" wait={2} />
    <clipPath id="above">
      <path d="M0-400H1440V440H0z" />
    </clipPath>
    <g clipPath="url(#above)">
      {[0, 6.5].map((wait) => (
        <g key={wait} transform="translate(1130 26)">
          <g style={{ animation: `launch 13s ${-wait}s linear infinite both` }}>
            <g style={{ animation: "swing 4s ease-in-out infinite" }}>
              <g transform="scale(.5)" strokeWidth={5}>
                <Chute tone={wait ? "pink" : "blue"} />
              </g>
            </g>
          </g>
        </g>
      ))}
    </g>
    <Ground color={SAND} />
    <Grass x={150} y={424} color="url(#orange)" />
    <Grass x={410} y={394} color="url(#orange)" />
    <Grass x={1200} y={406} color="url(#orange)" />
    {/* the tray everything lands in */}
    <path d="M684 306v36q0 18 18 18h156q18 0 18-18v-36" strokeWidth={27} />
    <path d="M684 306v36q0 18 18 18h156q18 0 18-18v-36" strokeWidth={20} stroke="#7d79bf" />
    <path d="M680 306v30" stroke="#fff" strokeOpacity={0.6} strokeWidth={4} />
    <Falling x={780} y={18} size={0.76} wait={0} />
    {/* Fold can hardly wait */}
    <g transform="translate(540 372) scale(1.12) translate(-100 -229)">
      <g style={own("hop 1.8s ease-in-out infinite")}>
        <Limb d="M80 180v44M120 180v44" color="#ffb640" />
        <Shoe x={78} y={222} />
        <Shoe x={122} y={222} flip />
        <Limb d="M30 128q-30-12-22-50" color="#ffb640" />
        <Glove x={8} y={66} flip />
        <Limb d="M172 128q28-10 24-46" color="#ffb640" />
        <Glove x={196} y={70} />
        <FoldBody look={[5, -5]} mouth="open" />
      </g>
    </g>
    <g transform="translate(1000 370) scale(1.02) translate(-104 -215)">
      <BitBody look={[-5, -4]} />
    </g>
    {/* the pipe the parcels came through */}
    <Pipe d="M1412-24V74a22 22 0 0 1-22 22h-48" />
    <path d="M1346 60v72l-34 14V46z" fill="url(#yellow)" />
    <Ring x={1350} y={96} size={56} />
    <rect x={1302} y={38} width={14} height={116} rx={7} fill="url(#orange)" />
    <Star x={620} y={60} r={13} color={CREAM} wait={1} />
    <Star x={960} y={80} r={10} color={CREAM} wait={2.4} />
  </Art>
);
