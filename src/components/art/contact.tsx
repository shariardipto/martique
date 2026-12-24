"use client";

import { cn } from "@/lib/utils";
import { Art, CREAM, Glove, INK, Limb, own, Shoe, type ArtProps } from "./kit";
import { BitBody, BitCase } from "./people";

/* Drawings of the Contact page: a phone made of two cans, and the things on a writing desk. */

/** An old can with a string at the bottom of it. It opens to the right. */
const Can = () => (
  <>
    <path d="M-30-26h52v52h-52q-8-26 0-52z" fill="url(#steel)" />
    <path d="M-16-26q-8 26 0 52M8-26q-8 26 0 52" strokeWidth={2.4} />
    <path d="M-16-26h24q-8 26 0 52h-24q-8-26 0-52z" fill="url(#orange)" />
    <ellipse cx={22} rx={10} ry={26} fill="url(#steel)" />
    <ellipse cx={22} rx={6} ry={19} fill="#494c53" strokeWidth={2.4} />
  </>
);

/**
 * The string, one line from can to can. It stretches with the space between them and keeps its thickness.
 * Its box goes from the back of the lying can (58% down) to the back of Bit's can (at the top).
 */
export const Cord = ({ className }: { className?: string }) => (
  <Art box="0 0 100 100" fit="none" className={cn("overflow-visible", className)}>
    {[8.5, 3.5].map((width, i) => (
      <path key={width} d="M0 58C12 115 88 122 100 0" stroke={i ? "#ffc85c" : INK} strokeWidth={width} vectorEffect="non-scaling-stroke" />
    ))}
  </Art>
);

/** Bit has picked up. */
export const BitOnPhone = (props: ArtProps) => (
  <Art box="0 0 260 250" {...props}>
    <Limb d="M134 196v38M174 196v38" color="#8f8bc8" />
    <Shoe x={132} y={240} color="url(#pink)" />
    <Shoe x={176} y={240} flip color="url(#pink)" />
    <Limb d="M220 144q26 8 20 40" color="#8f8bc8" />
    <Glove x={238} y={196} turn={180} flip />
    <g transform="translate(50 30)">
      <BitCase look={[-5, 1]} />
    </g>
    <g transform="translate(58 126) rotate(-8)">
      <Can />
    </g>
    <Limb d="M88 166q-34 14-34-14" color="#8f8bc8" />
    <Glove x={52} y={146} turn={8} />
  </Art>
);

/** The other can, for the visitor. */
export const FreeCan = (props: ArtProps) => (
  <Art box="0 0 120 110" {...props}>
    <g transform="translate(50 56) rotate(-164) scale(1.15)">
      <Can />
    </g>
  </Art>
);

/** Sound that comes out of a can. */
export const Ringing = (props: ArtProps) => (
  <Art box="0 0 60 80" line={6} {...props}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${44 - i * 16} ${26 - i * 9}q${-10 - i * 3} ${14 + i * 9} 0 ${28 + i * 18}`} stroke="#ffc85c" style={own(`twinkle 1.6s ${-0.3 * i}s ease-in-out infinite`)} />
    ))}
  </Art>
);

/** The edge of a stamp: small bites all around. `x` and `y` say how many there are on each side. */
const bites = (x: number, y: number, r: number) => {
  const side = (count: number, dx: number, dy: number) => `l${dx * r} ${dy * r}${`a${r} ${r} 0 0 0 ${dx * 2 * r} ${dy * 2 * r}l${dx * r} ${dy * r}`.repeat(count)}`;
  return `M0 0${side(x, 1, 0)}${side(y, 0, 1)}${side(x, -1, 0)}${side(y, 0, -1)}z`;
};

/** A stamp with Bit on it, and the postmark of Dhaka across it. */
export const Stamp = (props: ArtProps) => (
  <Art box="-64 -6 204 150" {...props}>
    <path d={bites(7, 8, 4.500)} transform="translate(26 2)" fill="#fffdf6" />
    <rect x={38} y={14} width={76} height={94} fill="url(#pop)" strokeWidth={2.6} />
    <g transform="translate(43 16) scale(.32)" strokeWidth={7}>
      <BitBody />
    </g>
    <text x={76} y={102} textAnchor="middle" fontSize={15.500} fill={INK} stroke="none" className="font-groovy">
      Martique
    </text>
    <g strokeWidth={2.600} strokeOpacity={0.62}>
      <circle cx={-6} cy={92} r={44} />
      <circle cx={-6} cy={92} r={31} />
      <path d="M34 72q14-9 28 0t28 0 28 0M37 86q14-9 28 0t28 0 28 0M37 100q14-9 28 0t28 0 28 0" />
    </g>
    <g fill={INK} fillOpacity={0.7} stroke="none" textAnchor="middle" fontWeight={700}>
      <text x={-6} y={90} fontSize={13.500} letterSpacing={0.6}>
        DHAKA
      </text>
      <text x={-6} y={106} fontSize={12}>
        1230
      </text>
    </g>
  </Art>
);

/** A clock without hands. Its middle is the middle of the picture. */
export const ClockFace = (props: ArtProps) => (
  <Art box="0 0 140 140" {...props}>
    <path d="M42 122l-12 14M98 122l12 14" strokeWidth={11} />
    <path d="M42 122l-12 14M98 122l12 14" strokeWidth={5} stroke="#ffb640" />
    <path d="M22 40Q14 14 42 12q14 0 20 10M118 40q8-26-20-28-14 0-20 10" fill="url(#pink)" />
    <circle cx={70} cy={72} r={58} fill="url(#orange)" />
    <circle cx={70} cy={72} r={46} fill={CREAM} />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={i % 3 ? "M70 32v4" : "M70 32v9"} transform={`rotate(${i * 30} 70 72)`} strokeWidth={i % 3 ? 3 : 4.500} />
    ))}
  </Art>
);

/** A closed envelope with a drop of wax on it. */
export const Envelope = (props: ArtProps) => (
  <Art box="0 0 200 130" {...props}>
    <rect x={6} y={8} width={188} height={114} rx={12} fill={CREAM} />
    <path d="M10 116l62-56M190 116l-62-56" />
    <path d="M10 14l78 64q12 9 24 0l78-64" fill="#fff8ec" />
    <circle cx={100} cy={80} r={17} fill="url(#pink)" />
    <path d="M93 80l5 6 10-11" strokeWidth={4} stroke={CREAM} />
  </Art>
);
