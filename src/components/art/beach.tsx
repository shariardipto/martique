import { Art, CREAM, INK, Limb, type ArtProps } from "./kit";

/* The beach where new products come in with the tide. */

/** Palm tree, standing on its own zero point. */
export const Palm = ({ x, y, size, flip }: { x: number; y: number; size: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
    <path d="M-15 20Q14-90-12-232l17-4Q36-100 18 20z" fill="#e2d8c3" />
    <path d="M-8-22l25-3M-3-62l25-4M-1-104l24-4M-3-146l21-4M-7-188l19-4" />
    <path d="M-4-234q-66-50-118 6 38-16 62-6-38 10-48 50 44-42 104-50zM-4-234q64-58 120-2-38-14-62 0 40 8 50 52-44-44-108-50zM-4-234q-28-70 38-96-16 34-2 50-26 8-36 46z" fill="#d6cab5" />
    <circle cx={-14} cy={-225} r={10} fill="#cfc4af" />
    <circle cx={6} cy={-222} r={10} fill="#cfc4af" />
  </g>
);

/**
 * A beach far away, in shades of sand like the town behind the train. Its things stand where there is a gap between two bottles.
 * It goes on past both sides for wide windows, and the water covers its lower edge.
 */
export const Shore = (props: ArtProps) => (
  <Art box="0 0 1440 520" {...props}>
    <g stroke="#b9ae9c">
      <g transform="translate(0 74)">
        <circle cx={756} cy={96} r={52} fill="#f1e8d8" />
        <path d="M756 20V0M756 192v-20M680 96h-20M852 96h-20M702 42l-14-14M824 164l-14-14M810 42l14-14M688 164l14-14" />
      </g>
      <path d="M-760 380q180-80 420-20 200 40 400-10 180-70 360-16 200 46 400-6 220-70 440 6 200 50 400-10 240-60 520 20V530H-760z" fill="#ece2cf" />
      {/* A boat */}
      <path d="M364 330h132l-24 34h-86z" fill="#d6cab5" />
      <path d="M430 330V96q84 100 92 206zM418 314V132q-56 90-62 176z" fill="#f1e8d8" />
      <path d="M430 96V78l26 8-26 8" fill="#cfc4af" />
      {/* Lighthouse on a rock */}
      <path d="M972 382q40-66 110-52 72-4 116 60" fill="#d6cab5" />
      <path d="M1048 332l16-214h46l16 214z" fill="#f1e8d8" />
      <path d="M1060 176h54l4 48h-62zM1053 272h68l4 46h-75z" fill="#d6cab5" />
      <path d="M1056 118h62v-11h-62zM1066 107V74h42v33zM1058 74l29-28 29 28z" fill="#e2d8c3" />
      <path d="M1044 88l-60-15M1044 98l-64 7M1130 88l60-15M1130 98l64 7" />
      <Palm x={34} y={430} size={1.36} />
      <Palm x={1404} y={436} size={1.42} flip />
      <Palm x={-170} y={420} size={1} />
      <Palm x={1610} y={424} size={1.05} />
      <path d="M-760 440q260-70 560-20 300 40 520-6 240-50 480 4 240 50 480-4 260-50 480 6 220 40 440-10V530H-760z" fill="#e4dac6" />
    </g>
  </Art>
);

/** The top of a bottle: its cork, neck and shoulders. 300 wide, and the body below it takes over at both edges. */
export const BottleTop = ({ className }: ArtProps) => (
  <svg viewBox="0 0 300 200" aria-hidden fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <g className="cork" vectorEffect="non-scaling-stroke">
      <path d="M118 46L112 6q0-6 6-6h64q6 0 6 6l-6 40z" fill="#e9b878" vectorEffect="non-scaling-stroke" />
      <path d="M130 14h.1M152 24h.1M168 11h.1M140 32h.1" strokeWidth={5} vectorEffect="non-scaling-stroke" />
    </g>
    <path d="M108 50V96C108 138 0 128 0 200V203H300V200C300 128 192 138 192 96V50z" fill="oklch(0.94 0.045 var(--h))" stroke="none" />
    <path d="M0 200C0 128 108 138 108 96V56M192 56V96C192 138 300 128 300 200" vectorEffect="non-scaling-stroke" />
    <rect x={97} y={38} width={106} height={24} rx={10} fill="oklch(0.86 0.09 var(--h))" vectorEffect="non-scaling-stroke" />
    <path d="M108 78q42 15 84 0l24 4" strokeWidth={2.5} />
    <path d="M122 104v2M121 118q-8 14-34 24" stroke="#fff" strokeWidth={8} />
    <g className="fizz" strokeWidth={4}>
      <path d="M78 22L58 10M88-6L76-26M222 22l20-12M212-6l12-20" />
    </g>
  </svg>
);

/** A crab that tells everyone what is new. */
export const Crab = (props: ArtProps) => (
  <Art box="0 0 300 250" {...props}>
    <path d="M222 128V60" strokeWidth={13} />
    <path d="M222 128V60" strokeWidth={7} stroke="#e9b878" />
    <g transform="rotate(5 222 40)">
      <rect x={152} y={2} width={142} height={70} rx={12} fill="url(#yellow)" />
      <text x={223} y={52} textAnchor="middle" fontSize={44} fill={INK} stroke="none" className="font-groovy">
        New!
      </text>
    </g>
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(130 0) scale(${side} 1)`}>
        <Limb d="M54 204q28-6 40 22" color="#ff8455" width={8} />
        <Limb d="M44 212q22 2 28 26" color="#ff8455" width={8} />
        <Limb d="M30 216q12 8 14 26" color="#ff8455" width={8} />
      </g>
    ))}
    <Limb d="M64 176q-34-4-36-38" color="#ff8455" width={11} />
    <path d="M30 144Q2 132 8 98q4-18 20-24l2 30 14-28q20 14 16 42-4 24-30 26z" fill="url(#orange)" />
    <Limb d="M194 176q26-6 28-34" color="#ff8455" width={11} />
    <path d="M222 148q-26-8-24-36 2-12 12-16l6 20h12l8-20q12 8 10 24-4 26-24 28z" fill="url(#orange)" />
    <path d="M106 140V112M152 140V112" strokeWidth={13} />
    <path d="M106 140V112M152 140V112" strokeWidth={7} stroke="#ff8455" />
    <path d="M129 134q82 0 82 48 0 40-82 40t-82-40q0-48 82-48z" fill="url(#orange)" />
    <path d="M66 172q6-20 34-26" stroke="#fff" strokeWidth={7} />
    {[106, 152].map((x) => (
      <g key={x}>
        <circle cx={x} cy={102} r={19} fill="#fff" />
        <circle cx={x + 4} cy={104} r={9.5} fill={INK} stroke="none" />
        <circle cx={x + 7} cy={100} r={3} fill="#fff" stroke="none" />
      </g>
    ))}
    <path d="M112 184h34q-2 18-17 18t-17-18z" fill={CREAM} />
    <path d="M182 168h.1M190 184h.1M176 190h.1" strokeWidth={6} />
    <ellipse cx={90} cy={186} rx={10} ry={6} fill="#ff5d6e" fillOpacity={0.6} stroke="none" />
    <ellipse cx={164} cy={186} rx={10} ry={6} fill="#ff5d6e" fillOpacity={0.6} stroke="none" />
  </Art>
);

