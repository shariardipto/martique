"use client";

import { Art, INK, type ArtProps } from "./kit";
import { BitBody } from "./people";

/* The cart and the checkout. */

/** The right end of a conveyor belt. The last wheel is cut in half where the belt stops: this is the other half. */
export const BeltEnd = (props: ArtProps) => (
  <Art box="0 0 36 66" {...props}>
    <path d="M0 9a24 24 0 0 1 0 48" fill="#d3cabb" />
    <path d="M0 17a16 16 0 0 1 0 32" fill="#f6ebd8" />
    <path d="M0 25a8 8 0 0 1 0 16" fill={INK} stroke="none" />
    <path d="M8 33h4" strokeWidth={2.5} />
  </Art>
);

/** Bit sits in a shopping trolley with nothing else in it. */
export const EmptyTrolley = (props: ArtProps) => (
  <Art box="0 -30 330 322" {...props}>
    <g transform="translate(84 -28)">
      <BitBody look={[-4, 2]} />
    </g>
    <path d="M100 232l-12 28h178" strokeWidth={15} />
    <path d="M100 232l-12 28h178" strokeWidth={9} stroke="#cbc2b3" />
    <path d="M72 138L54 96H24" strokeWidth={15} />
    <path d="M72 138L54 96H24" strokeWidth={9} stroke="#cbc2b3" />
    <path d="M14 96h34" strokeWidth={20} />
    <path d="M14 96h34" strokeWidth={14} stroke="#ff8455" />
    <path d="M66 132h246q8 0 6 8l-22 88q-2 8-10 8H104q-8 0-10-8L62 140q-4-8 4-8z" fill="url(#pop)" />
    <path d="M124 134l10 100M168 134l4 100M212 134l-2 100M256 134l-10 100M74 168h238M84 202h220" strokeWidth={2.6} strokeOpacity={0.55} />
    <path d="M64 132h250" strokeWidth={9} />
    {[104, 262].map((x) => (
      <g key={x}>
        <circle cx={x} cy={273} r={16} fill="url(#slate)" />
        <circle cx={x} cy={273} r={6} fill="url(#steel)" />
      </g>
    ))}
  </Art>
);

/** A bank card, standing on its short side. */
export const BankCard = (props: ArtProps) => (
  <Art box="0 0 104 132" {...props}>
    <rect x={3} y={3} width={98} height={140} rx={12} fill="url(#orange)" />
    <path d="M3 24h98v20H3z" fill="url(#violet)" />
    <path d="M14 12h22" stroke="#fff" strokeWidth={4} strokeOpacity={0.8} />
    <rect x={18} y={60} width={28} height={22} rx={5} fill="url(#yellow)" />
    <path d="M18 71h28M32 60v22" strokeWidth={2} />
  </Art>
);
