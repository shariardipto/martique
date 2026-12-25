"use client";

import { Art, CREAM, Face, Glove, INK, Limb, own, Shoe, type ArtProps } from "./kit";
import { ProductShape } from "./objects";
import { BitBody, FoldBody, GlowBulb } from "./people";

/* Behind the counter: whoever is at work on a dashboard page. Everything stands on the lower edge of its picture. */

const FLOOR = "0 0 240 190";

/** A star with round corners. */
const starPath = (x: number, y: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const far = i % 2 ? r * 0.52 : r;
    return `${(x + far * Math.cos(angle)).toFixed(1)} ${(y + far * Math.sin(angle)).toFixed(1)}`;
  }).join("L")}z`;

const Feet = ({ x, y = 180, gap = 36, color }: { x: number; y?: number; gap?: number; color?: string }) => (
  <>
    <Shoe x={x - gap / 2} y={y} color={color} />
    <Shoe x={x + gap / 2} y={y} flip color={color} />
  </>
);

/** A parcel with tape and an arrow. */
const Parcel = ({ arrow = "M44 26v24M33 40l11 11 11-11" }: { arrow?: string }) => (
  <>
    <path d="M0 0h88v62q0 6-6 6H6q-6 0-6-6z" fill="url(#orange)" />
    <path d="M36 0h16v17l-5-4-3 4-3-4-5 4z" fill="url(#cream)" />
    <path d={arrow} strokeWidth={6.5} />
  </>
);

/** Purchases: Bit reads a very long receipt. */
export const BitWithReceipt = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <g transform="translate(66 9) scale(.84)">
      <BitBody look={[-5, 0]} />
    </g>
    <path d="M22 40l8-7 8 7 8-7 8 7 8-7 8 7 8-7v118q0 24-22 24H22q18-2 18-22 0-10-4-26-8-34-14-80z" fill="#fffaf0" />
    <path d="M36 58h32M38 72h18M41 88h28M44 102h16M47 118h22" strokeWidth={4} stroke="#cbc2b3" />
    <path d="M49 136h22" strokeWidth={6} stroke="#ff8455" />
    <Glove x={82} y={58} turn={-20} flip />
  </Art>
);

/** Downloads: Fold brings a parcel. */
export const FoldWithParcel = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <g transform="translate(30 -38)">
      <Limb d="M80 180v32M120 180v32" color="#ffb640" />
      <Shoe x={78} y={218} />
      <Shoe x={122} y={218} flip />
      <FoldBody mouth="open" look={[3, 3]} />
    </g>
    <g transform="translate(142 108) rotate(-5)">
      <Parcel />
    </g>
    <Limb d="M58 104q-18 40 20 48" color="#ffb640" />
    <Glove x={90} y={152} turn={80} />
    <Glove x={150} y={150} turn={70} />
    <Limb d="M194 82q24-8 34 24" color="#ffb640" />
    <Glove x={229} y={122} turn={186} />
  </Art>
);

/** Wishlist: a heart that waves. */
export const HeartWaves = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <Limb d="M102 140v34M138 140v34" color="#e25a87" />
    <Feet x={120} color="url(#violet)" />
    <Limb d="M54 98q-26 4-22 30" color="#e25a87" />
    <Glove x={32} y={138} turn={190} />
    <g style={own("wave 2.2s ease-in-out 3", "12% 92%")}>
      <Limb d="M184 98q26-4 26-34" color="#e25a87" />
      <Glove x={210} y={54} />
    </g>
    <path d="M120 164C48 124 34 92 42 60 50 28 92 18 120 52 148 18 190 28 198 60 206 92 192 124 120 164z" fill="url(#pink)" />
    <path d="M60 66q4-18 20-20" stroke="#fff" strokeWidth={6} />
    <Face x={120} y={88} mouth="open" />
  </Art>
);

/** Reviews: a star that tells what it thinks. */
export const StarTalks = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <Limb d="M62 140v34M92 140v34" color="#ffb640" />
    <Feet x={77} gap={30} color="url(#orange)" />
    <path d={starPath(77, 96, 62)} strokeWidth={22} />
    <path d={starPath(77, 96, 62)} strokeWidth={16} stroke="url(#yellow)" fill="url(#yellow)" />
    <Face x={77} y={94} size={0.86} mouth="open" look={[4, -2]} />
    <path d="M150 14h72q16 0 16 16v38q0 16-16 16h-38l-26 22 5-22h-13q-16 0-16-16V30q0-16 16-16z" fill={CREAM} />
    {[162, 186, 210].map((x) => (
      <path key={x} d={starPath(x, 50, 11)} fill="url(#orange)" strokeWidth={2.4} />
    ))}
  </Art>
);

/** Profile: a camera that has just taken a picture. */
export const CameraSmiles = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <path d="M92 118L66 184M118 118v66M144 118l26 66" strokeWidth={13} />
    <path d="M92 118L66 184M118 118v66M144 118l26 66" strokeWidth={7} stroke="#ffb35c" />
    <path d="M76 40l10-18h34l10 18z" fill="url(#steel)" />
    <rect x={138} y={24} width={32} height={18} rx={5} fill="url(#yellow)" />
    <rect x={46} y={38} width={144} height={92} rx={20} fill="url(#violet)" />
    <rect x={62} y={52} width={112} height={64} rx={16} fill="url(#cream)" />
    <Face x={118} y={82} size={0.9} look={[4, 2]} />
    <g style={own("sway 5s ease-in-out infinite", "10% 90%")}>
      <Limb d="M188 100q22 4 20-22" color="#8f8bc8" />
      <g transform="rotate(10 214 44)">
        <path d="M190 14h48v58h-48z" fill={CREAM} />
        <path d="M196 20h36v36h-36z" fill="url(#blue)" />
        <path d="M200 56q1-15 14-15t14 15z" fill="url(#pink)" />
        <circle cx={214} cy={33} r={8.500} fill="url(#yellow)" />
      </g>
      <Glove x={208} y={80} turn={-8} />
    </g>
  </Art>
);

/** Add product: Glow has an idea, and there is a box for it. */
export const GlowMakes = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <g transform="translate(76 -6) scale(.84)">
      <Limb d="M86 182v28M114 182v28" color="#cbc2b3" />
      <Shoe x={84} y={218} color="url(#violet)" />
      <Shoe x={116} y={218} flip color="url(#violet)" />
      <Limb d="M152 120q24 0 26-30" color="#ffb640" />
      <g transform="rotate(24 180 74)">
        <path d="M168 10h24v82l-12 26-12-26z" fill="url(#pink)" />
        <path d="M168 92q4-5 8 0 4 4 8 0 4-5 8 0l-12 26z" fill={CREAM} />
        <path d="M176.500 111h7l-3.500 7z" fill={INK} />
        <path d="M168 10V0h24v10z" fill="url(#steel)" />
      </g>
      <Glove x={179} y={74} turn={20} />
      <GlowBulb look={[-5, 4]} />
    </g>
    <g transform="translate(26 62) rotate(-8 40 40) scale(.4)" strokeWidth={6}>
      <ProductShape kind="browser" />
    </g>
    <path d="M22 122L4 104M108 122l18-16" strokeWidth={16} />
    <path d="M22 122L4 104M108 122l18-16" strokeWidth={10} stroke="#ffc07f" />
    <g transform="translate(21 120)">
      <Parcel arrow="M44 52V28M33 38l11-11 11 11" />
    </g>
  </Art>
);

/** Sales: the board with the numbers is happy with them. */
export const BoardOfSales = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <path d="M74 136l-22 48M166 136l22 48" strokeWidth={13} />
    <path d="M74 136l-22 48M166 136l22 48" strokeWidth={7} stroke="#cbc2b3" />
    <path d="M28 32h184v104q0 10-10 10H38q-10 0-10-10z" fill="url(#cream)" />
    <rect x={18} y={18} width={204} height={20} rx={10} fill="url(#violet)" />
    <Face x={76} y={84} size={0.95} mouth="open" look={[4, 0]} />
    <path d="M124 128v-22h18v22z" fill="url(#pink)" />
    <path d="M150 128V88h18v40z" fill="url(#yellow)" />
    <path d="M176 128V64h18v64z" fill="url(#orange)" />
    <path d="M118 128h84" />
    <path d="M122 86l24-18 14 6 22-24M168 48h16v16" strokeWidth={5} />
  </Art>
);

/** Earnings: a coin falls into the piggy bank. */
export const PiggyBank = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <g style={own("coin 2.6s ease-in 3 both")}>
      <circle cx={120} cy={22} r={18} fill="url(#yellow)" />
      <circle cx={120} cy={22} r={10} strokeWidth={2.4} strokeOpacity={0.5} />
    </g>
    <path d="M194 108q24-2 20-18t-16-2q2 12 18 8" strokeWidth={11} />
    <path d="M194 108q24-2 20-18t-16-2q2 12 18 8" strokeWidth={5} stroke="#f08db0" />
    <path d="M74 158v26h22v-20M144 164v20h22v-26" fill="url(#pink)" />
    <path d="M62 74Q46 40 62 32q22 2 34 22M178 74q16-34 0-42-22 2-34 22" fill="url(#pink)" />
    <ellipse cx={120} cy={114} rx={78} ry={60} fill="url(#pink)" />
    <path d="M98 60q22-5 44 0" strokeWidth={9} />
    <path d="M56 100q6-20 22-28" stroke="#fff" strokeWidth={6} />
    <Face x={120} y={104} size={1.05} mouth={null} look={[0, -4]} />
    <ellipse cx={120} cy={130} rx={21} ry={14} fill="url(#pink)" />
    <path d="M113 128v4M127 128v4" strokeWidth={6} />
    <path d="M106 150q14 11 28 0" />
  </Art>
);

/** Users: who is there? */
export const Crowd = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <path d="M150 196V96q0-34 34-34t34 34v100z" fill="url(#green)" />
    <path d="M184 64V44" strokeWidth={11} />
    <path d="M184 64V44" strokeWidth={5} stroke="#8aa833" />
    <circle cx={184} cy={38} r={9} fill="url(#pink)" />
    <Face x={184} y={100} size={0.72} look={[-3, 1]} />
    <path d="M20 196v-82q0-16 16-16h46q16 0 16 16v82z" fill="url(#blue)" />
    <path d="M30 98q4-22 28-22t30 22" fill="url(#orange)" />
    <Face x={58} y={132} size={0.72} look={[3, 1]} />
    <path d="M74 198q-8-150 46-150t46 150z" fill="url(#yellow)" />
    <path d="M102 54q-4-20 8-26 0 12 10 14 2-14 14-16-2 16 4 28" fill="url(#violet)" />
    <Face x={120} y={100} size={0.95} mouth="open" look={[0, 2]} />
  </Art>
);

/** Featured products: an open carton is proud of what comes out of it. */
export const CartonOfStars = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <Limb d="M60 132q-28 0-30-30" color="#e9d3a6" />
    <Limb d="M180 132q28 0 30-30" color="#e9d3a6" />
    <Glove x={29} y={92} turn={-14} />
    <Glove x={211} y={92} turn={14} flip />
    <path d="M58 92l16-22h92l16 22z" fill="#c9b592" />
    <rect x={70} y={44} width={38} height={62} rx={6} transform="rotate(-14 89 75)" fill="url(#blue)" />
    <path d="M80 62l18-4M82 72l18-4" strokeWidth={2.600} />
    <circle cx={160} cy={72} r={18} fill="url(#pink)" />
    <circle cx={160} cy={72} r={5} fill={CREAM} />
    <g style={own("bob 5s ease-in-out infinite")}>
      <path d={starPath(122, 44, 36)} fill="url(#yellow)" />
      <Face x={122} y={44} size={0.56} />
    </g>
    <path d="M58 92L74 70 50 56 32 78z" fill="#f1e4ca" />
    <path d="M182 92l-16-22 24-14 18 22z" fill="#e6d6b7" />
    <path d="M58 92h124v104H58z" fill="#efe2c8" />
    <path d="M106 92h28v17l-7-4-7 4-7-4-7 4z" fill="#dcc79d" />
    <Face x={120} y={136} mouth="open" look={[0, -4]} />
  </Art>
);

/** Featured creators: Bit blows bubbles, and somebody looks out of the biggest one. */
export const BitBlows = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <g transform="translate(2 38) scale(.7)">
      <BitBody look={[5, -3]} />
    </g>
    <path d="M137 152l22-46" strokeWidth={11} />
    <path d="M137 152l22-46" strokeWidth={5} stroke="#ffb640" />
    <ellipse cx={166} cy={92} rx={13} ry={17} transform="rotate(26 166 92)" strokeWidth={10} />
    <ellipse cx={166} cy={92} rx={13} ry={17} transform="rotate(26 166 92)" strokeWidth={4.5} stroke="#ffb640" fill="#b3cfee" fillOpacity={0.6} />
    <g style={own("bob 6s ease-in-out infinite")}>
      <circle cx={194} cy={50} r={32} fill="url(#pink)" />
      <path d="M172 44q4-16 18-18" stroke="#fff" strokeWidth={5} />
      <Face x={195} y={50} size={0.68} mouth="open" look={[-3, 2]} />
    </g>
    <circle cx={142} cy={38} r={12} fill="url(#violet)" />
    <circle cx={220} cy={104} r={9} fill="url(#yellow)" />
    <circle cx={150} cy={64} r={5} fill="url(#orange)" />
  </Art>
);

/** Seller applications: the letter box has post. */
export const Postbox = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <path d="M120 146v44" strokeWidth={27} strokeLinecap="butt" />
    <path d="M120 146v44" strokeWidth={21} stroke="#e9b878" strokeLinecap="butt" />
    <g style={own("sway 5s ease-in-out infinite", "50% 100%")}>
      <path d="M72 50l66-26 14 38-66 26z" fill={CREAM} />
      <path d="M72 50l44 14 22-40" strokeWidth={2.600} />
    </g>
    <path d="M44 150V88q0-34 34-34h84q34 0 34 34v62z" fill="url(#orange)" />
    <path d="M60 86q4-16 20-18" stroke="#fff" strokeWidth={6} />
    <rect x={82} y={64} width={76} height={11} rx={5.500} fill={INK} />
    <Face x={120} y={108} mouth="open" look={[0, 3]} />
    <path d="M36 146h168q5 0 5 5v5q0 5-5 5H36q-5 0-5-5v-5q0-5 5-5z" fill="url(#steel)" />
    <path d="M196 116h16V66" strokeWidth={12} />
    <path d="M196 116h16V66" strokeWidth={6} stroke="#cbc2b3" />
    <path d="M212 64h24l-7 9 7 9h-24z" fill="url(#pink)" />
  </Art>
);

const scallops = `M${Array.from({ length: 12 }, (_, i) => {
  const at = (n: number) => `${(120 + 58 * Math.cos((n * Math.PI) / 6)).toFixed(1)} ${(82 + 58 * Math.sin((n * Math.PI) / 6)).toFixed(1)}`;
  return `${i ? "" : at(0)}A16 16 0 0 1 ${at(i + 1)}`;
}).join("")}z`;

/** Verification: the badge itself. */
export const Rosette = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <path d="M88 116l-22 70 27-10 19 14 14-62zM152 116l22 70-27-10-19 14-14-62z" fill="url(#violet)" />
    <path d={scallops} fill="url(#blue)" />
    <circle cx={120} cy={82} r={45} fill="url(#cream)" />
    <Face x={120} y={78} mouth="open" />
    <circle cx={174} cy={122} r={22} fill="url(#green)" />
    <path d="M164 123l7 8 14-17" strokeWidth={6} />
  </Art>
);

/** Orders: a list with ticks. */
export const ClipboardTicks = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <Limb d="M104 160v14M136 160v14" color="#ff8a57" />
    <Feet x={120} gap={34} color="url(#violet)" />
    <Limb d="M54 98q-24 6-20 30" color="#ff8a57" />
    <Glove x={34} y={138} turn={190} />
    <Limb d="M186 98q26 0 26-32" color="#ff8a57" />
    <Glove x={212} y={56} />
    <rect x={52} y={24} width={136} height={146} rx={16} fill="url(#orange)" />
    <rect x={64} y={38} width={112} height={120} rx={8} fill="url(#cream)" />
    <path d="M92 32q0-8 8-8h6q2-12 14-12t14 12h6q8 0 8 8v10H92z" fill="url(#steel)" />
    <Face x={120} y={74} size={0.9} />
    <path d="M80 122l6 6 10-12M106 124h54M80 144l6 6 10-12M106 146h38" strokeWidth={4.500} />
  </Art>
);

/** Categories: a shelf with a bit of everything. */
export const FullShelf = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <path d="M10 8v178M230 8v178" strokeWidth={13} />
    <path d="M10 8v178M230 8v178" strokeWidth={7} stroke="#cbc2b3" />
    {(
      [
        ["book", 26, 6],
        ["frame", 94, 6],
        ["slides", 160, 6],
        ["browser", 26, 92],
        ["tiles", 94, 92],
        ["poster", 164, 92],
      ] as const
    ).map(([kind, x, y]) => (
      <g key={kind} transform={`translate(${x} ${y + 9}) scale(.29)`} strokeWidth={7}>
        <ProductShape kind={kind} />
      </g>
    ))}
    <path d="M6 70h228v13H6zM6 156h228v13H6z" fill="#e9b878" />
  </Art>
);

/** Coupons: a ticket that is worth something. */
export const TicketWaves = (props: ArtProps) => (
  <Art box={FLOOR} {...props}>
    <Limb d="M100 134v40M136 134v40" color="#ffb640" />
    <Feet x={118} color="url(#pink)" />
    <g transform="rotate(-7 120 90)">
      <Limb d="M24 96Q2 104 8 126" color="#ffb640" />
      <Glove x={9} y={136} turn={186} />
      <g style={own("wave 2.2s ease-in-out 3", "12% 92%")}>
        <Limb d="M214 86q18-6 14-34" color="#ffb640" />
        <Glove x={227} y={42} />
      </g>
      <path d="M30 42h180q10 0 10 10v22a17 17 0 0 0 0 34v22q0 10-10 10H30q-10 0-10-10v-22a17 17 0 0 0 0-34V52q0-10 10-10z" fill="url(#yellow)" />
      <path d="M146 50v84" strokeDasharray="6 9" />
      <Face x={90} y={86} size={1.05} mouth="open" look={[4, 1]} />
      <text x={183} y={111} textAnchor="middle" fontSize={52} fill={INK} stroke="none" className="font-groovy">
        %
      </text>
    </g>
  </Art>
);

/** An in-tray with papers in it, seen from the front. */
export const Tray = ({ papers, ...props }: ArtProps & { papers: number }) => (
  <Art box="0 0 150 104" {...props}>
    <path d="M14 104V38M136 104V38" strokeWidth={11} />
    <path d="M14 104V38M136 104V38" strokeWidth={5} stroke="#cbc2b3" />
    {Array.from({ length: Math.min(papers, 5) }, (_, i) => (
      <g key={i} transform={`translate(75 ${62 - i * 11}) rotate(${[-1.5, 2, -3, 1.5, -2][i]})`}>
        <path d="M-50-8H50V12H-50z" fill={i % 2 ? "url(#cream)" : "#fffaf0"} />
        <path d="M-38 0h34" strokeWidth={3.500} stroke={["#ff8455", "#8f8bc8", "#e25a87", "#8aa833", "#6490cb"][i]} />
      </g>
    ))}
    <path d="M6 66h138l-6 34q-1 6-7 6H19q-6 0-7-6z" fill="url(#pop)" />
    <path d="M56 86h38" strokeWidth={9} />
    <path d="M56 86h38" strokeWidth={3.500} stroke={CREAM} />
  </Art>
);
