import { cn } from "@/lib/utils";
import { Art, CREAM, Face, INK, type ArtProps } from "./kit";

/* Drawings of the page for new sellers. */

/** A coin that lies in a pile, with the sign of the visitor's own money, or with a face. */
const Coin = ({ x, y, happy, oh }: { x: number; y: number; happy?: boolean; oh?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={26} fill="url(#yellow)" />
    {happy || oh ? (
      <Face x={0} y={-1} size={0.62} mouth={oh ? "oh" : "open"} look={oh ? [0, 4] : [3, 0]} />
    ) : (
      <>
        <circle r={18} strokeWidth={2.2} strokeOpacity={0.4} />
        <g fill={INK} fillOpacity={0.75} stroke="none" fontSize={24} fontWeight={700} textAnchor="middle">
          <text y={8.5} className="in-bdt">
            ৳
          </text>
          <text y={8.5} className="in-usd">
            $
          </text>
        </g>
      </>
    )}
  </g>
);

/** Four, three and two: the nine coins of the seller. */
const pile = [
  [-312, -38],
  [-260, -38],
  [-208, -38],
  [-156, -38],
  [-286, -83],
  [-234, -83],
  [-182, -83],
  [-260, -128],
  [-208, -128],
] as const;

/** Nine coins on one end of a seesaw and one on the other. It tips over with `on:`. */
export const Seesaw = ({ className }: ArtProps) => (
  <Art box="0 -70 760 450" className={className}>
    <g fill={CREAM} strokeWidth={9} textAnchor="middle" className="font-groovy" style={{ paintOrder: "stroke" }}>
      <text x={150} y={62} fontSize={124}>
        90%
      </text>
      <text x={676} y={96} fontSize={56}>
        10%
      </text>
    </g>
    <path d="M362 236L306 366q-5 14 10 14h128q15 0 10-14l-56-130q-18-26-36 0z" fill="url(#green)" />
    <Face x={380} y={322} size={0.95} mouth="oh" look={[-3, -5]} />
    <g className="rotate-3 transition-transform duration-[1100ms] ease-[cubic-bezier(0.3,1.5,0.5,1)] on:-rotate-7" style={{ transformOrigin: "380px 232px" }}>
      <g transform="translate(380 232)">
        <path d="M-346-12v-34M346-12v-34" strokeWidth={14} />
        <path d="M-346-12v-34M346-12v-34" strokeWidth={8} stroke="#ff8a57" />
        {pile.map(([x, y], i) => (
          <Coin key={i} x={x} y={y} happy={i === 1 || i === 6 || i === 7} />
        ))}
        <Coin x={300} y={-38} oh />
        <rect x={-360} y={-13} width={720} height={26} rx={13} fill="url(#orange)" />
        <circle r={8} fill="url(#steel)" />
      </g>
    </g>
  </Art>
);

/** The clip that holds the paper on the board. */
export const Clip = ({ className }: ArtProps) => (
  <Art box="0 0 150 62" className={cn("block", className)}>
    <path d="M10 40q0-14 14-14h24q4-23 27-23t27 23h24q14 0 14 14v18H10z" fill="url(#steel)" />
    <circle cx={75} cy={23} r={7} fill="#e9b878" />
    <path d="M24 46h102" strokeWidth={2.4} strokeOpacity={0.35} />
  </Art>
);
