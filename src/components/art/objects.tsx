"use client";

import type { ObjectKind } from "@/lib/catalog";
import { Art, CREAM, INK, type ArtProps } from "./kit";

/* The seven product types. All stand on the same floor: y = 184 of 190. */

const groovy = { fontFamily: "var(--font-caprasimo)", stroke: "none", fill: INK } as const;
const plain = { fontFamily: "var(--font-poppins)", fontWeight: 700, stroke: "none", fill: INK } as const;

const Website = () => (
  <>
    <rect x={14} y={30} width={186} height={154} rx={16} fill="url(#cream)" />
    <path d="M14 60V46q0-16 16-16h154q16 0 16 16v14z" fill="url(#violet)" />
    {["#ff7d5c", "#ffc65c", "#cbdc5d"].map((color, i) => (
      <circle key={color} cx={34 + i * 18} cy={45} r={5.5} fill={color} strokeWidth={2.4} />
    ))}
    <text x={30} y={96} fontSize={25} {...groovy}>
      Hello!
    </text>
    <path d="M32 114h58M32 125h40" strokeWidth={5} stroke="#cbc2b3" />
    <rect x={30} y={140} width={62} height={24} rx={12} fill="url(#orange)" />
    <g>
      <rect x={112} y={76} width={74} height={92} rx={10} fill="url(#blue)" />
      <circle cx={162} cy={101} r={12} fill="url(#yellow)" />
      <path d="M112 142q18-26 38-6 14-16 36-2v24q0 10-10 10h-54q-10 0-10-10z" fill="url(#green)" />
    </g>
    <path d="M176 128l38 32-18 2 9 18-10 5-9-18-13 11z" fill="url(#pink)" />
  </>
);

const Kit = () => (
  <>
    <rect x={14} y={34} width={192} height={150} rx={18} fill="url(#cream)" />
    <rect x={28} y={48} width={78} height={76} rx={13} fill="url(#green)" />
    <text x={67} y={101} fontSize={43} textAnchor="middle" {...groovy}>
      Aa
    </text>
    <rect x={118} y={48} width={74} height={33} rx={16.5} fill="url(#pink)" />
    <circle cx={175} cy={64.500} r={12} fill={CREAM} />
    <rect x={118} y={91} width={74} height={33} rx={16.5} fill="url(#yellow)" />
    <text x={155} y={113} fontSize={14} textAnchor="middle" {...plain}>
      Click me
    </text>
    <path d="M38 153h144" strokeWidth={13} />
    <path d="M38 153h144" stroke="#e6dcc9" strokeWidth={7} />
    <path d="M38 153h84" stroke="#ff8455" strokeWidth={7} />
    <circle cx={122} cy={153} r={14} fill="url(#violet)" />
  </>
);

const Book = () => (
  <>
    <path d="M24 152h158q10 0 10 9v14q0 9-10 9H24q-12 0-12-16t12-16z" fill="url(#pink)" />
    <path d="M186 158H36q-8 2-8 10t8 10h150z" fill={CREAM} />
    <path d="M44 165h138M44 172h138" strokeWidth={2} stroke="#cbc2b3" />
    <path d="M150 24l24 10v116l-24 2z" fill={CREAM} />
    <path d="M158 30v118M166 33v117" strokeWidth={2} stroke="#cbc2b3" />
    <path d="M46 34q0-14 14-14h86q8 0 8 8v116q0 8-8 8H60q-14 0-14-14z" fill="url(#violet)" />
    <path d="M62 20v132" />
    <text x={108} y={58} fontSize={24} textAnchor="middle" {...groovy} fill={CREAM}>
      Good
    </text>
    <text x={108} y={81} fontSize={24} textAnchor="middle" {...groovy} fill={CREAM}>
      Ideas
    </text>
    <circle cx={108} cy={112} r={16} fill="url(#yellow)" />
    <path d="M108 88v4M128 98l-4 3M88 98l4 3M134 114h-5M82 114h5" stroke="#ffe1a3" />
    <path d="M102 114l6 6 6-6M108 120v7" strokeWidth={2.4} />
  </>
);

const Poster = () => (
  <>
    <path d="M38 34h122v138H38z" fill="url(#orange)" />
    <circle cx={99} cy={132} r={40} fill="url(#pink)" />
    <circle cx={99} cy={132} r={27} fill="url(#yellow)" />
    <path d="M38 138q30-22 62-4t60-6v44H38z" fill="url(#violet)" />
    <text x={99} y={84} fontSize={42} textAnchor="middle" {...groovy} fill={CREAM} stroke={INK} strokeWidth={5} paintOrder="stroke">
      Pop!
    </text>
    <rect x={26} y={22} width={146} height={18} rx={9} fill="url(#cream)" />
    <rect x={26} y={166} width={146} height={18} rx={9} fill="url(#cream)" />
    <g transform="rotate(9 190 120)">
      <path d="M178 58h24v88l-12 30-12-30z" fill="url(#yellow)" />
      <path d="M186 60v86M194 60v86" strokeWidth={2} />
      <path d="M178 146q4-5 8 0 4 4 8 0 4-5 8 0l-12 30z" fill={CREAM} />
      <path d="M186.500 167h7l-3.500 9z" fill={INK} />
      <path d="M178 58v-10h24v10z" fill="url(#steel)" />
      <path d="M178 48q-1-15 12-15t12 15z" fill="url(#pink)" />
    </g>
  </>
);

const Frame = () => (
  <>
    <path d="M58 142l-16 42M152 142l16 42M105 20v-8" strokeWidth={13} />
    <path d="M58 142l-16 42M152 142l16 42M105 20v-8" strokeWidth={7} stroke="#ffb35c" />
    <rect x={18} y={20} width={174} height={118} rx={8} fill="url(#cream)" />
    <rect x={30} y={32} width={150} height={94} rx={3} fill="url(#pink)" />
    <circle cx={146} cy={58} r={14} fill="url(#yellow)" />
    <path d="M30 112l42-52 30 34 14-14 64 40v6H30z" fill="url(#violet)" />
    <path d="M58 77l14-17 15 17-8 7-7-6-7 6z" fill={CREAM} />
    <path d="M30 116q40-20 74-6t76-6v22H30z" fill="url(#green)" />
    <rect x={28} y={136} width={154} height={13} rx={5} fill="url(#yellow)" />
    <path d="M176 122q26-4 34 18 6 24-14 32-14 5-15-7-1-9-11-6-14 3-14-12 1-21 20-25z" fill="url(#cream)" />
    {[
      [174, 138, "url(#orange)"],
      [189, 134, "url(#yellow)"],
      [201, 146, "url(#blue)"],
      [199, 160, "url(#pink)"],
    ].map(([x, y, color]) => (
      <circle key={x} cx={x} cy={y} r={5} fill={String(color)} strokeWidth={2.4} />
    ))}
  </>
);

const Code = () => (
  <>
    <rect x={14} y={32} width={184} height={152} rx={16} fill={INK} />
    <path d="M14 62V48q0-16 16-16h152q16 0 16 16v14z" fill="url(#pink)" />
    {["#ff7d5c", "#ffc65c", "#cbdc5d"].map((color, i) => (
      <circle key={color} cx={34 + i * 18} cy={47} r={5.5} fill={color} strokeWidth={2.4} />
    ))}
    <g strokeWidth={9}>
      <path d="M36 84h40" stroke="#fbbdd3" />
      <path d="M92 84h28" stroke={CREAM} />
      <path d="M52 104h62" stroke="#ffc65c" />
      <path d="M130 104h22" stroke="#aaa6d6" />
      <path d="M52 124h30" stroke={CREAM} />
      <path d="M98 124h22" stroke="#cbdc5d" />
      <path d="M36 144h46" stroke="#ff8455" />
      <path d="M36 164h24" stroke="#aaa6d6" />
    </g>
    <rect x={128} y={122} width={80} height={62} rx={15} fill="url(#yellow)" />
    <path d="M153 142l-11 11 11 11M183 142l11 11-11 11M172 137l-8 32" strokeWidth={6} />
  </>
);

const Slides = () => (
  <>
    <path d="M110 136v26M72 184l38-24 38 24" strokeWidth={13} />
    <path d="M110 136v26M72 184l38-24 38 24" strokeWidth={7} stroke="#cbc2b3" />
    <rect x={20} y={32} width={180} height={112} rx={6} fill="url(#cream)" />
    <rect x={10} y={20} width={200} height={19} rx={9.5} fill="url(#blue)" />
    <text x={36} y={68} fontSize={20} {...groovy}>
      Big News
    </text>
    <path d="M36 128V104h20v24zM64 128V94h20v34zM92 128V82h20v46z" fill="url(#pink)" />
    <path d="M64 128V94h20v34z" fill="url(#yellow)" />
    <path d="M92 128V82h20v46z" fill="url(#orange)" />
    <path d="M30 128h92" />
    <circle cx={158} cy={98} r={27} fill="url(#violet)" />
    <path d="M158 98V71a27 27 0 0 1 25 37z" fill="url(#yellow)" />
    <path d="M110 144v10" strokeWidth={3} />
    <circle cx={110} cy={158} r={5} fill="url(#orange)" />
  </>
);

const kinds: Record<ObjectKind, () => React.JSX.Element> = { browser: Website, tiles: Kit, book: Book, poster: Poster, frame: Frame, brackets: Code, slides: Slides };

/** One product type as a part of a bigger drawing, 220 by 190. */
export const ProductShape = ({ kind }: { kind: ObjectKind }) => kinds[kind]();

/** One product type as a drawing. */
export const ProductArt = ({ kind, ...props }: ArtProps & { kind: ObjectKind; line?: number }) => (
  <Art box="0 0 220 190" {...props}>
    <ProductShape kind={kind} />
  </Art>
);
