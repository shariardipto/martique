"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, Face, Hose, INK, Joint, own, Pipe, SAND, Star, Steam, type ArtProps } from "./kit";

/** Three clouds in one, with a flat floor. */
export const Cloud = ({ tone = "pink", ...props }: ArtProps & { tone?: "pink" | "orange" }) => (
  <Art box="0 0 420 180" {...props}>
    <path d="M4 172q18-26 62-22 0-34 40-34 2-40 44-40 14-56 66-56t66 54q44-2 46 42 42-2 42 32 34-4 46 24z" fill={`url(#${tone})`} />
    <path d="M78 172q0-24 34-22 4-30 38-28 14-38 62-38t62 38q34-2 38 26 34 0 34 24z" fill="url(#cream)" />
    <path d="M136 172q2-16 26-14 10-32 48-32t48 32q24-2 26 14z" fill={`url(#${tone === "pink" ? "violet" : "yellow"})`} />
  </Art>
);

/** Where one scene flows into the next. `under` is the colour below. The shape is a wave, or a drop that folds over. */
export function Edge({ under, shape = "hill", flip, className }: { under: string; shape?: "hill" | "drop"; flip?: boolean; className?: string }) {
  const d =
    shape === "hill"
      ? "M-10 92C180 104 330 74 520 42S900 8 1090 52s280 34 360 22V202H-10z"
      : "M-10 40C300 20 700 -8 836 26c96 24 8 62-22 82-46 32 40 60 190 62 210 4 320-14 446-8v42H-10z";
  return (
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden className={cn("pointer-events-none relative block h-24 w-full sm:h-32 lg:h-[13.8vw]", flip && "-scale-x-100", className)}>
      <path d={d} fill={under} stroke={INK} strokeWidth={3} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** The box with the dials: it stands with its feet at y 330. */
const Dials = () => (
  <>
    <path d="M296 330v-22h30v22M418 330v-22h30v22" fill="url(#steel)" />
    <rect x={276} y={190} width={192} height={120} rx={14} fill="url(#steel)" />
    <path d="M296 212h96v68h-96z" fill={INK} />
    <g strokeLinecap="butt" strokeWidth={13}>
      {["#8f8bc8", "#f191b3", "#ff8455", "#ffc65c"].map((color, i) => (
        <path key={color} d={`M${312 + i * 21} 280v-46`} stroke={color} style={own(`bar 1.${6 + i}s ${-i * 0.45}s ease-in-out infinite`, "50% 100%")} />
      ))}
    </g>
    <circle cx={430} cy={226} r={14} fill="url(#yellow)" />
    <path d="M430 226l5-7" />
    <circle cx={430} cy={264} r={14} fill="url(#pink)" />
    <path d="M430 264l-6-6M300 296h144" />
    <path d="M326 190v-16h28v16M392 190v-30h24v30" fill="url(#cream)" />
    <circle cx={340} cy={162} r={11} fill="url(#orange)" style={own("twinkle 1.6s ease-in-out infinite")} />
    <Steam x={404} y={146} size={1.5} />
  </>
);

/** The machine that catches the rainbow: funnel, pipes, dials and steam. Its box is 1440 wide, like the hero above it. `children` fall into the funnel. */
export const Machine = ({ box = "0 0 1440 470", children, ...props }: ArtProps & { box?: string; children?: ReactNode }) => (
  <Art box={box} {...props}>
    {/* left: the pipe that feeds the machine */}
    <Pipe d="M-20 250H60q40 0 40-40V120" width={30} />
    <Joint x={100} y={124} w={46} h={18} />
    <Pipe d="M150 446V390q0-44 44-44H560q38 0 38-38V214q0-40 40-40h34q34 0 34 34v44q0 40 40 40H880q42 0 42-42V178q0-42 42-42h332q44 0 44 44t-44 44h-40" width={30} />
    <Joint x={150} y={446} w={46} h={18} />
    <path d="M150 474c-9 13-13 19-13 26a13 13 0 0 0 26 0c0-7-4-13-13-26z" fill="url(#pink)" />
    <Joint x={250} y={346} h={46} />
    <Joint x={512} y={346} h={46} />
    <circle cx={598} cy={262} r={25} fill="url(#steel)" />
    <circle cx={598} cy={262} r={16} fill="url(#orange)" />
    <path d="M598 262l7-8" />

    <Dials />

    {/* right: the funnel */}
    <path d="M742 270q34-12 70 0v44q-36 12-70 0z" fill="url(#cream)" />
    <Joint x={1040} y={136} h={46} />
    <Pipe d="M1460 70h-60q-40 0-40-40v-56" width={30} />
    <Joint x={1360} y={-26} w={46} h={18} />
    <Joint x={1240} y={224} w={18} h={50} />
    {children}
    <path d="M1160 158l72 44v44l-72 44z" fill="url(#yellow)" />
    <path d="M1146 146h16v156h-16z" fill="url(#orange)" />
    <path d="M1172 190v68" stroke="#fff" strokeWidth={5} />
  </Art>
);

/** The same factory for phones and tablets: the rainbow falls from the sky into an upright funnel. */
export const SmallFactory = ({ className, children }: ArtProps & { children: ReactNode }) => (
  <Art box="0 0 800 880" className={className}>
    <path d="M-20 590C120 520 260 520 400 560S680 600 820 540V890H-20z" fill={SAND} stroke={INK} />
    <path d="M-20 868H820V900H-20z" fill={SAND} stroke="none" />
    <Pipe d="M600 740v32q0 44-44 44H-40" width={30} />
    <Joint x={420} y={816} h={46} />
    <Joint x={96} y={816} h={46} />
    <g transform="translate(-116 471)">
      <Dials />
    </g>
    {children}
    <path d="M528 668h144l-46 62h-52z" fill="url(#yellow)" />
    <path d="M510 652h180v17H510z" fill="url(#orange)" />
    <Joint x={600} y={738} w={50} h={18} />
    <path d="M556 680l14 20" stroke="#fff" strokeWidth={5} />
  </Art>
);

/** Faint tools in the background of a cream section. */
export const Tools = (props: ArtProps) => (
  <Art box="0 0 1440 900" {...props}>
    <g stroke="#cfc3ae" strokeWidth={3}>
      <g transform="translate(120 120)">
        <circle r={34} />
        <circle r={13} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
          <path key={turn} transform={`rotate(${turn})`} d="M-9-34v-13h18v13" />
        ))}
      </g>
      <g transform="translate(182 176) scale(.62)">
        <circle r={34} />
        <circle r={13} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
          <path key={turn} transform={`rotate(${turn})`} d="M-9-34v-13h18v13" />
        ))}
      </g>
      <g transform="translate(1262 66) rotate(14)">
        <path d="M0 60l24-60 24 60-24 34zM24 0v52M0-14h48v12H0z" />
        <circle cx={24} cy={58} r={6} />
        <path d="M-60-8H0M48-8h60M-66-14h12v12h-12zM102-14h12v12h-12z" />
      </g>
      <path d="M1180 250l10 14 16-4-4 16 14 10-16 5 1 16-13-9-13 9 1-16-16-5 14-10-4-16z" transform="rotate(8 1180 260)" />
      <path d="M70 420l-20 20 20 20M116 420l20 20-20 20M100 412l-14 56" />
      <path d="M1322 420h70v52h-70zM1322 436h70M1332 428h.1M1342 428h.1" />
      <path d="M250 232q14-14 26 0t26 0M1120 190q10 18 24 8t24 4" />
      <path d="M40 700h64v78H40zM58 700v22h28v-22M54 744h36v34H54z" />
      <path d="M1340 730a30 30 0 1 1 28 40q-12 0-8-12 3-9-7-10-13-1-13-18z" />
    </g>
  </Art>
);

/** A bubble with something inside. Three shapes, so a row of them never looks copied. */
export function BubbleRing({ look, className }: { look: number; className?: string }) {
  const tone = ["yellow", "violet", "pink", "orange"][look % 4]!;
  return (
    <Art box="0 0 300 300" className={cn("absolute inset-0 size-full", className)} line={3.5}>
      {look % 4 === 0 && (
        <g style={own("bob 6s ease-in-out infinite")}>
          <circle cx={34} cy={82} r={30} fill={`url(#${tone})`} />
          <circle cx={66} cy={40} r={16} fill={`url(#${tone})`} />
          <path d="M18 72q6-10 16-12M58 34q4-5 9-5" stroke="#fff" strokeWidth={5} />
        </g>
      )}
      {look % 4 === 1 && (
        <g style={own("bob 8s -3s ease-in-out infinite")}>
          <circle cx={38} cy={232} r={27} fill={`url(#${tone})`} />
          <circle cx={74} cy={274} r={14} fill={`url(#${tone})`} />
          <path d="M24 226q4-9 13-11" stroke="#fff" strokeWidth={5} />
        </g>
      )}
      {look % 4 === 2 && <path d="M52 118a32 32 0 1 1-10-62 27 27 0 1 1 48-16 40 40 0 0 1 20 10z" fill={`url(#${tone})`} />}
      {look % 4 === 3 && (
        <g style={own("bob 7s -2s ease-in-out infinite")}>
          <circle cx={266} cy={62} r={24} fill={`url(#${tone})`} />
          <circle cx={284} cy={106} r={12} fill={`url(#${tone})`} />
          <path d="M254 54q4-8 12-9" stroke="#fff" strokeWidth={5} />
        </g>
      )}
      <path fillRule="evenodd" d="M150 28a122 122 0 1 0 .1 0zM150 48a102 102 0 1 1-.1 0z" fill={`url(#${tone})`} />
      <path d="M150 38q54 0 86 40M46 176q4 24 16 42" stroke="#fff" strokeWidth={7} />
      <path d="M118 60A96 96 0 0 1 240 114 132 132 0 0 0 118 60z" fill="#fff" fillOpacity={0.92} stroke="none" />
    </Art>
  );
}

/** Stars along both sides of a night section, away from its text. */
export const SideStars = () =>
  (
    [
      [1.2, 9, 1],
      [97, 16, 0.8],
      [2.6, 34, 0.7],
      [98.2, 47, 1.1],
      [1, 63, 0.8],
      [96.6, 71, 0.7],
      [2.2, 88, 1],
      [98, 93, 0.8],
    ] as const
  ).map(([x, y, size], i) => (
    <svg key={y} viewBox="-15 -15 30 30" aria-hidden className="pointer-events-none absolute w-4 lg:w-7" style={{ left: `${x}%`, top: `${y}%`, transform: `translateX(-50%) scale(${size})` }}>
      <Star x={0} y={0} r={14} color={[SAND, "#8f8bc8", "#ff8455"][i % 3]!} wait={i * 0.5} />
    </svg>
  ));

/** Stars spread over a night section. */
export const Stars = ({ className }: { className?: string }) => (
  <Art box="0 0 1440 800" fit="xMidYMin slice" className={cn("absolute inset-0 size-full", className)}>
    {(
      [
        [92, 120, 14, SAND, 0],
        [240, 380, 9, "#8f8bc8", 1],
        [60, 560, 11, "#ff8455", 2],
        [330, 90, 7, SAND, 3],
        [430, 640, 12, SAND, 1.5],
        [640, 34, 8, "#8f8bc8", 2.4],
        [760, 720, 9, "#ff8455", 0.6],
        [930, 40, 11, SAND, 3.4],
        [1010, 560, 8, SAND, 2.2],
        [1120, 300, 10, "#8f8bc8", 0.9],
        [1230, 96, 9, "#ff8455", 1.8],
        [1350, 420, 14, SAND, 2.8],
        [1290, 690, 9, "#8f8bc8", 0.3],
      ] as const
    ).map(([x, y, r, color, wait]) => (
      <Star key={x} {...{ x, y, r, color, wait }} />
    ))}
    <g fill={SAND} stroke="none" opacity={0.55}>
      {[
        [170, 250],
        [500, 220],
        [700, 430],
        [840, 330],
        [1070, 200],
        [1180, 520],
        [1400, 210],
        [360, 520],
        [30, 330],
        [560, 760],
      ].map(([cx, cy]) => (
        <circle key={cx} {...{ cx, cy }} r={3} />
      ))}
    </g>
  </Art>
);

/** The machine that says yes: a card goes in, a tick comes out. */
export const PayMachine = (props: ArtProps) => (
  <Art box="0 0 470 330" {...props}>
    <Steam x={66} y={300} size={1.8} />
    <Steam x={330} y={306} size={2} />
    <Hose d="M150 150Q60 150 66 226" width={26} color="#6b7280" />
    <path d="M36 224h60l10 34H26z" fill="url(#slate)" />
    <path d="M160 238h44v42h-44zM286 238h44v42h-44z" fill="url(#slate)" />
    <path d="M152 258h60M278 258h60" strokeWidth={4} />
    <rect x={128} y={88} width={234} height={154} rx={26} fill="url(#yellow)" />
    <path d="M150 88v154M340 88v154" strokeWidth={2.400} />
    <rect x={168} y={108} width={74} height={14} rx={7} fill={INK} />
    <clipPath id="slot">
      <path d="M150-60h110V116H150z" />
    </clipPath>
    <g clipPath="url(#slot)">
      <g style={own("card 3.4s ease-in-out infinite")}>
      <path d="M176 34q0-8 8-8h42q8 0 8 8v80h-58z" fill="url(#violet)" />
      <path d="M176 52h58v14h-58z" fill={INK} />
      <rect x={184} y={78} width={18} height={14} rx={3} fill="url(#yellow)" />
      </g>
    </g>
    <Face x={246} y={164} size={1.05} mouth="open" look={[-3, -2]} />
    <path d="M352 118h26q20 0 20-20V84" strokeWidth={17} />
    <path d="M352 118h26q20 0 20-20V84" strokeWidth={11} stroke="#cbc2b3" />
    <g style={own("sway 3s ease-in-out infinite")}>
      <circle cx={398} cy={56} r={38} fill="url(#green)" />
      <path d="M380 57l13 14 24-29" strokeWidth={9} />
    </g>
  </Art>
);

/** The file comes down by parachute. */
/** A parcel on a parachute. `rope` is the colour of its strings: pale at night. */
export const Delivery = ({ rope = INK, ...props }: ArtProps & { rope?: string }) => (
  <Art box="0 0 320 360" {...props}>
    <g style={own("sway 5s ease-in-out infinite", "50% 0%")}>
      <path d="M40 128l88 116M118 134l30 108M202 134l-30 108M280 128l-88 116" stroke={rope} strokeWidth={2.600} />
      <path d="M22 130Q26 14 160 14t138 116q-20-20-46 0-24-22-50 4-22-22-42 0-20-22-42 0-26-26-50-4-26-20-46 0z" fill="url(#violet)" />
      <path d="M118 134Q112 50 160 14q48 36 42 120-22-22-42 0-20-22-42 0z" fill="url(#cream)" />
      <path d="M68 130Q80 44 160 14M252 130Q240 44 160 14" />
      <path d="M96 240h128v88q0 8-8 8H104q-8 0-8-8z" fill="url(#orange)" />
      <path d="M96 240h128l-12-16H108z" fill="url(#yellow)" />
      <path d="M146 224h28v36l-7-5-7 5-7-5-7 5z" fill="url(#cream)" />
      <path d="M160 272v32M147 292l13 13 13-13M140 320h40" strokeWidth={7} />
    </g>
  </Art>
);

/* ---------- The train that carries the product types ---------- */

export const Engine = (props: ArtProps) => (
  <Art box="0 0 330 290" {...props}>
    <Steam x={86} y={48} size={2.1} />
    <path d="M62 96l-8-36h50l-8 36z" fill="url(#violet)" />
    <path d="M48 60h62" strokeWidth={9} />
    <path d="M168 84q0-14 14-14h112v150H168z" fill="url(#pink)" />
    <path d="M150 54h160q8 0 8 8v10H142v-10q0-8 8-8z" fill="url(#orange)" />
    <rect x={196} y={92} width={76} height={62} rx={10} fill="#cfe3f5" />
    <path d="M208 134q4-24 22-30" stroke="#fff" strokeWidth={6} />
    <path d="M70 96h100v124H70q-46 0-46-62t46-62z" fill="url(#yellow)" />
    <path d="M124 96v124" />
    <Face x={74} y={150} size={1.02} mouth="open" look={[-4, 1]} />
    <path d="M136 96q0-24 18-24t18 24z" fill="url(#steel)" />
    <rect x={20} y={214} width={292} height={24} rx={6} fill="url(#violet)" />
    <path d="M24 238L-4 262h54v-24z" fill="url(#orange)" />
    {[
      [84, 250, 26],
      [150, 250, 26],
      [244, 242, 34],
    ].map(([x, y, r]) => (
      <Wheel key={x} x={x!} y={y!} r={r!} />
    ))}
    <path d="M84 250h66l94-8" strokeWidth={10} />
    <path d="M84 250h66l94-8" strokeWidth={4} stroke="#efe8db" />
    <path d="M312 228h24" strokeWidth={8} />
  </Art>
);

const Wheel = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g className="wheel">
    <circle cx={x} cy={y} r={r} fill="url(#steel)" />
    <circle cx={x} cy={y} r={r - 9} fill="url(#cream)" />
    <path d={`M${x - r + 9} ${y}h${2 * r - 18}M${x} ${y - r + 9}v${2 * r - 18}`} />
    <circle cx={x} cy={y} r={5} fill={INK} />
  </g>
);

/** An open wagon in the colour of `--h`. */
export const Wagon = (props: ArtProps) => (
  <Art box="0 0 280 130" {...props}>
    <path d="M-24 82h40M264 82h40" strokeWidth={8} />
    <path d="M8 6h264l-12 76q-1 8-10 8H30q-9 0-10-8z" style={{ fill: "oklch(0.77 0.145 var(--h))" }} />
    <path d="M12 10h30l5 78H30q-7 0-8-7z" fill="#fff" fillOpacity={0.35} stroke="none" />
    <path d="M0 0h280v16H0z" fill="url(#cream)" />
    <path d="M40 16l6 74M240 16l-6 74" strokeWidth={2.4} />
    <rect x={14} y={86} width={252} height={14} rx={5} fill="url(#steel)" />
    <Wheel x={70} y={104} r={23} />
    <Wheel x={210} y={104} r={23} />
  </Art>
);

/** A quiet town on the other side of the water. */
export const Town = (props: ArtProps) => (
  <Art box="0 0 1440 430" {...props}>
    <g stroke="#b9ae9c" strokeWidth={3}>
      <path d="M-20 430V300q70-90 190-60 90-96 210-22 120-60 230 24 130-70 270-6 120-90 250-10 130-60 330 20v184z" fill="#e6dcc8" />
      <path d="M92 254V134h84v112" fill="#ded3be" />
      <path d="M84 134l50-46 50 46z" fill="#cfc4af" />
      <path d="M108 158h18v24h-18zM142 158h18v24h-18zM108 200h18v24h-18zM142 200h18v24h-18z" />
      <path d="M196 240V176h96v52" fill="#e9dfcc" />
      <path d="M196 176h96l-14-24h-68zM214 194h16v18h-16zM246 194h16v18h-16z" fill="#d8cdb8" />
      <path d="M690 236l22-134h52l22 134" />
      <path d="M700 176h76M704 150h68M708 126h60M700 176l68-50M776 176l-68-50" strokeWidth={2} />
      <path d="M684 40h108v62H684zM676 40l62-38 62 38z" fill="#ded3be" />
      <path d="M724 84V60l14 14 14-14v24" strokeWidth={5} />
      <path d="M1040 232V120h74v104" fill="#ded3be" />
      <path d="M1040 120q37-40 74 0zM1077 100V66M1077 66l26 9-26 9" fill="#cfc4af" />
      <path d="M1056 142h16v26h-16zM1084 142h16v26h-16zM1056 184h16v26h-16zM1084 184h16v26h-16z" />
      <path d="M1130 236v-70h120v76" fill="#e9dfcc" />
      <path d="M1130 166l20-20 20 20 20-20 20 20 20-20 20 20M1150 190h20v20h-20zM1192 190h20v20h-20z" fill="#d8cdb8" />
      <path d="M470 252v-60M470 192q-34 0-30-34 2-34 30-40 28 6 30 40 4 34-30 34zM560 262v-46M560 216q-26 0-24-28 2-26 24-32 22 6 24 32 2 28-24 28zM936 244v-50M936 194q-28 0-26-30 2-28 26-34 24 6 26 34 2 30-26 30zM1330 250v-60M1330 190q-34 0-30-34 2-34 30-40 28 6 30 40 4 34-30 34z" fill="#d8cdb8" />
      <path d="M350 84q-18 0-16-15 4-12 18-9 6-16 26-13 16 4 16 18 18-1 17 11-2 9-15 8zM850 66q-16 0-14-13 4-10 16-8 6-14 24-11 14 3 14 15 15 0 15 10-2 8-13 7z" fill="#efe6d5" />
    </g>
  </Art>
);

/* ---------- Under water ---------- */

export const Submarine = (props: ArtProps) => (
  <Art box="0 0 330 220" {...props}>
    <path d="M176 62V22h34" strokeWidth={17} />
    <path d="M176 62V22h34" strokeWidth={11} stroke="#ffb35c" />
    <circle cx={210} cy={22} r={11} fill="#cfe3f5" />
    <path d="M34 128L8 92v72z" fill="url(#pink)" />
    <g style={own("flame .4s ease-in-out infinite", "50% 50%")}>
      <path d="M4 96q-10 32 0 64M4 96q12 32 0 64" fill="url(#steel)" />
    </g>
    <path d="M118 74q2-22 22-22h64q20 0 24 22z" fill="url(#orange)" />
    <path d="M170 68q138 0 138 62t-138 62q-138 0-138-62t138-62z" fill="url(#yellow)" />
    <path d="M96 78q-34 52 0 104M46 150q124 34 250-2" />
    <circle cx={232} cy={122} r={39} fill="url(#steel)" />
    <circle cx={232} cy={122} r={29} fill="#cfe3f5" />
    <path d="M208 146V118q0-4 4-4h8l4 5h16q4 0 4 4v22q-18 10-36 1z" fill="url(#orange)" strokeWidth={2.4} />
    <circle cx={220} cy={130} r={2.500} fill={INK} stroke="none" />
    <circle cx={233} cy={130} r={2.500} fill={INK} stroke="none" />
    <path d="M221 137q5 5 11 0" strokeWidth={2.4} />
    <path d="M212 104q6-8 16-8" stroke="#fff" strokeWidth={6} />
    <circle cx={148} cy={122} r={18} fill="url(#steel)" />
    <circle cx={148} cy={122} r={11} fill="#cfe3f5" />
    <path d="M286 92l34-12M290 166l30 14" strokeWidth={6} />
  </Art>
);

/** A fish with a cursor for a tail. */
export const Fish = ({ tone = "orange", ...props }: ArtProps & { tone?: string }) => (
  <Art box="0 0 150 90" {...props}>
    <path d="M44 46L6 12l6 34-6 34z" fill={`url(#${tone})`} />
    <path d="M34 46q26-36 66-34 34 4 46 34-12 30-46 34-40 2-66-34z" fill={`url(#${tone})`} />
    <path d="M96 13q-16 33 0 66M62 34q10 12 0 24M76 28q12 18 0 36" />
    <path d="M70 18q10-18 34-14l-6 9z" fill={`url(#${tone})`} />
    <circle cx={120} cy={38} r={9} fill="#fff" />
    <circle cx={122} cy={39} r={4.500} fill={INK} stroke="none" />
    <path d="M143 53q-8 5-16 1" />
  </Art>
);

export const Weed = ({ tone = "green", ...props }: ArtProps & { tone?: string }) => (
  <Art box="0 0 170 320" {...props}>
    <g style={own("sway 6s ease-in-out infinite", "50% 100%")}>
      <path d="M58 320q-46-60-14-120 24-44-8-90 54 32 40 92-14 58 14 118z" fill={`url(#${tone})`} />
      <path d="M100 320q-14-76 20-126 34-54 6-126-6-26-20-48 66 36 62 112-6 66-28 100-18 38-4 88z" fill={`url(#${tone})`} />
      <path d="M70 312q-30-50-8-104M116 312q-8-66 18-112 24-44 14-98" strokeWidth={2.4} />
    </g>
  </Art>
);

const bubble = [
  [30, 190, 12],
  [62, 150, 7],
  [44, 96, 16],
  [76, 50, 8],
  [36, 20, 10],
] as const;
export const Bubbles = (props: ArtProps) => (
  <Art box="0 0 110 220" {...props}>
    {bubble.map(([x, y, r], i) => (
      <g key={y} style={own(`rise 5s ${-i}s ease-in infinite both`)}>
        <circle cx={x} cy={y} r={r} fill="#ffffff30" stroke="#dcebf7" strokeWidth={2.600} />
        <path d={`M${x - r * 0.4} ${y - r * 0.2}q${r * 0.1}-${r * 0.3} ${r * 0.4}-${r * 0.35}`} stroke="#fff" strokeWidth={2.4} />
      </g>
    ))}
  </Art>
);

/** The treasure: files, of course. */
export const Chest = (props: ArtProps) => (
  <Art box="0 0 260 210" {...props}>
    <path d="M40 92Q36 24 74 22h112q38 2 34 70z" fill="url(#violet)" />
    <path d="M54 92q-2-52 26-54h100q28 2 26 54z" fill={INK} />
    <g transform="rotate(-9 90 80)">
      <path d="M62 40h36l16 16v60H62z" fill="url(#cream)" />
      <path d="M98 40v16h16M74 72h28M74 84h20" />
    </g>
    <g transform="rotate(8 160 76)">
      <path d="M138 44h34l16 16v58h-50z" fill="url(#pink)" />
      <path d="M172 44v16h16M150 78h26M150 90h16" />
    </g>
    <circle cx={128} cy={82} r={17} fill="url(#yellow)" />
    <path d="M128 72v20M122 78h9q5 5 0 8h-7" strokeWidth={2.4} />
    <path d="M30 92h200v88q0 12-12 12H42q-12 0-12-12z" fill="url(#orange)" />
    <path d="M30 124h200M62 92v100M198 92v100" />
    <path d="M112 92h36v30q0 14-18 14t-18-14z" fill="url(#yellow)" />
    <circle cx={130} cy={112} r={4.500} fill={INK} />
    <path d="M130 114v8" />
  </Art>
);

export const Shells = (props: ArtProps) => (
  <Art box="0 0 330 130" {...props}>
    <path d="M60 14l13 30 33 3-25 21 8 32-29-17-29 17 8-32-25-21 33-3z" fill="url(#orange)" />
    <path d="M52 58h.1M66 56h.1M58 72h.1M72 70h.1" strokeWidth={5} />
    <path d="M196 104q-44-4-42-40 6-36 42-38 36 2 42 38 2 36-42 40z" fill="url(#pink)" />
    <path d="M196 104V28M196 104l-26-66M196 104l26-66M196 104l-40-40M196 104l40-40" strokeWidth={2.4} />
    <path d="M182 104h28l-6 12h-16z" fill="url(#pink)" />
    <path d="M280 104q0-20 20-20t20 20zM6 118h34M262 118h60M120 120h22" />
  </Art>
);
