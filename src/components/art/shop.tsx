import type { ReactNode } from "react";
import type { ObjectKind } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { DUSK } from "./balloons";
import { Art, CREAM, drips, Glove, INK, Limb, type ArtProps } from "./kit";
import { ProductShape } from "./objects";
import { GlowBulb } from "./people";

/* A little shop on an island in the sky. It opens with `on:`, see features/home/open-shop.tsx, or part by part, see features/sellers/shop-builder.tsx. */

const BOX = "0 0 640 640";
const SPRING = "ease-[cubic-bezier(0.3,1.7,0.5,1)]";

/** A picture on top of the others that moves as a whole: see art/stands.tsx. */
const Part = ({ x, y, className, children }: ArtProps & { x: number; y: number; children: ReactNode }) => (
  <Art moves box={BOX} className={cn("absolute inset-0 size-full transition duration-500", className)} style={{ transformOrigin: `${x / 6.4}% ${y / 6.4}%` }}>
    {children}
  </Art>
);

/** Grass that hangs over the edge, from right to left. */
const GRASS = `M22 500q0-24 106-28 192-10 384 0 106 4 106 28${drips([
  [44, 26],
  [56, 60],
  [50, 34],
  [66, 72],
  [48, 38],
  [70, 62],
  [46, 30],
  [62, 70],
  [52, 36],
  [58, 56],
  [44, 28],
])}z`;

/** What is for sale: left edge, floor, size, and when it hops into its place. */
const goods = [
  { kind: "browser", x: 158, y: 335, size: 0.3, wait: "on:delay-500" },
  { kind: "frame", x: 226, y: 335, size: 0.3, wait: "on:delay-600" },
  { kind: "book", x: 154, y: 424, size: 0.38, wait: "on:delay-700" },
  { kind: "tiles", x: 234, y: 424, size: 0.36, wait: "on:delay-800" },
] as const;

/** Wide letters count for more, so a name in capitals gets smaller too. */
const wide = (text: string) => [...text].reduce((sum, letter) => sum + (/[A-ZMWmw@&]/.test(letter) ? 0.84 : /[ilj.,' ]/.test(letter) ? 0.36 : 0.6), 0);

/** The name in one line, or in two when it is long, as big as the board allows. */
function sign(name: string) {
  const words = name.split(" ");
  let lines = [name];
  if (wide(name) > 9 && words.length > 1) {
    const cuts = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]);
    lines = cuts.reduce((best, cut) => (Math.max(...cut.map(wide)) < Math.max(...best.map(wide)) ? cut : best));
  }
  return { lines, size: Math.min(lines.length > 1 ? 39 : 58, 392 / Math.max(...lines.map(wide))) };
}

/** What is ready in a shop that is still being planned. */
export interface ShopParts {
  shutter: boolean;
  goods: ObjectKind | null;
  keeper: boolean;
  lamp: boolean;
  door: "closed" | "soon" | "open";
}

/** One sign on the door. It turns in when it is its time, and away again. */
const DoorSign = ({ text, size, color, className }: { text: string; size: number; color: string; className: string }) => (
  <Part x={459} y={352} className={className}>
    <path d="M459 350l-24 18M459 350l24 18" />
    <rect x={424} y={366} width={70} height={28} rx={7} fill={color} />
    <text x={459} y={380 + size * 0.35} textAnchor="middle" fontSize={size} fill={INK} stroke="none" className="font-groovy">
      {text}
    </text>
  </Part>
);

const IN = cn("-rotate-90 opacity-0 on:rotate-0 on:opacity-100 on:delay-300", SPRING);

/** The shop with its name on the board. With `parts`, every part waits for its own turn. Without, they all follow the `data-turn` around the shop. */
export function LittleShop({ name, parts, className }: ArtProps & { name: string; parts?: ShopParts }) {
  const { lines, size } = sign(name);
  const turn = (on?: boolean) => (parts ? { "data-turn": on ? "on" : "off" } : {});
  return (
    <div aria-hidden className={cn("relative aspect-square", className)}>
      <Art box={BOX} className="absolute inset-0 size-full">
        <circle cx={320} cy={300} r={292} fill="#363234" stroke={DUSK} />
        {/* The island */}
        <path d="M36 506h568q-6 40-62 52-18 40-84 34-36 40-112 34-84 16-128-26-76 4-98-40-70-8-84-54z" fill="url(#violet)" />
        <path d="M150 556q20 12 44 4M300 592q22 10 48 0M452 560q22 6 40-8M236 566h.1M404 574h.1" strokeOpacity={0.55} />
        <path d={GRASS} fill="url(#green)" />
        {/* A lamp and a tree */}
        <path d="M72 476V330q0-18 18-18" strokeWidth={13} />
        <path d="M72 476V330q0-18 18-18" strokeWidth={7} stroke="#cbc2b3" />
        <path d="M58 486h28v-10H58z" fill="url(#steel)" />
        <path d="M566 486v-70" strokeWidth={15} />
        <path d="M566 486v-70" strokeWidth={9} stroke="#e9b878" />
        <circle cx={566} cy={384} r={44} fill="url(#pink)" />
        <path d="M566 384m-26 0a26 26 0 0 1 26-26 18 18 0 0 1 18 18 12 12 0 0 1-12 12" strokeWidth={4} />
        {/* The house */}
        <path d="M122 200h396v282H122z" fill="url(#cream)" />
        <path d="M112 462h416v24H112z" fill="url(#steel)" />
        <path d="M150 262h252v162H150z" fill="#ffd98a" />
        <path d="M150 262h252v40H150z" fill="#ffc85c" stroke="none" />
        <path d="M150 336h146v10H150z" fill="#e9b878" />
        <path d="M422 478V322q0-34 37-34t37 34v156z" fill="url(#orange)" />
        <circle cx={459} cy={328} r={20} fill="#dff0f8" />
        <circle cx={484} cy={404} r={5} fill="url(#yellow)" />
        <path d="M410 474h98v14h-98z" fill="#e9b878" />
      </Art>
      {goods.map(({ kind, x, y, size: scale, wait }) => (
        // Another kind of goods hops in as something new.
        <Part
          key={`${kind} ${parts?.goods ?? ""}`}
          x={x + 105 * scale}
          y={y}
          className={parts ? cn("animate-in duration-500 zoom-in-0 fill-mode-backwards", SPRING, wait.replace("on:", ""), !parts.goods && "hidden") : cn("scale-0 on:scale-100", SPRING, wait)}
        >
          <g transform={`translate(${x} ${y - 184 * scale}) scale(${scale})`} strokeWidth={5}>
            <ProductShape kind={parts?.goods ?? kind} />
          </g>
        </Part>
      ))}
      <div className="contents" {...turn(parts?.keeper)}>
        <Part x={344} y={424} className={cn("scale-y-75 on:scale-y-100 on:delay-500", SPRING, parts && "translate-y-1/4 opacity-0 on:translate-y-0 on:opacity-100 on:delay-100")}>
          <g transform="translate(264 288) scale(.8)">
            <GlowBulb look={[-2, 1]} />
          </g>
        </Part>
      </div>
      {/* Shutter, only to be seen inside the window */}
      <div {...turn(parts?.shutter)} className="absolute top-[40.9%] left-[23.4%] h-[25.4%] w-[39.5%] overflow-hidden">
        <Art moves box="0 0 252 162" fit="none" className="size-full transition-transform duration-[900ms] ease-in-out on:-translate-y-[84%]">
          <path d="M-4-4h260v166H-4z" fill="url(#steel)" />
          <path d="M0 18h252M0 38h252M0 58h252M0 78h252M0 98h252M0 118h252M0 138h252" strokeWidth={2.5} strokeOpacity={0.6} />
          <path d="M104 146h44v9h-44z" fill={INK} />
        </Art>
      </div>
      <div className="contents" {...turn(parts?.keeper)}>
        <Part x={382} y={410} className={cn("translate-y-[10%] rotate-45 opacity-0 on:translate-y-0 on:rotate-0 on:opacity-100 on:delay-700", SPRING)}>
          <Limb d="M380 408q34 2 30-40" color="#ffb640" width={9} />
          <Glove x={409} y={362} />
        </Part>
      </div>
      <Art box={BOX} className="absolute inset-0 size-full">
        <path d="M150 262h252v162H150z" strokeWidth={5} />
        <rect x={134} y={420} width={284} height={20} rx={9} fill="#e9b878" />
        {/* Awning */}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${104 + i * 48} 246L${(120 + i * 44.45).toFixed(1)} 200h44.4L${152 + i * 48} 246q0 21-24 21t-24-21z`} fill={i % 2 ? CREAM : parts ? "var(--pop)" : "#ff8a57"} style={{ transition: "fill 400ms" }} />
        ))}
        {/* Board with the name */}
        <path d="M108 184h424v18H108z" fill="url(#steel)" />
        <path d="M118 66q202-42 404 0 24 6 24 30v66q0 24-24 24H118q-24 0-24-24V96q0-24 24-30z" fill="url(#violet)" />
        <path d="M124 80q196-38 392 0 16 4 16 20v56q0 16-16 16H124q-16 0-16-16v-56q0-16 16-20z" stroke="#ffc85c" strokeWidth={6} strokeDasharray=".1 17" />
        <g fontSize={size} fill={CREAM} strokeWidth={7} textAnchor="middle" className="font-groovy" style={{ paintOrder: "stroke" }}>
          {lines.map((line, i) => (
            <text key={i} x={320} y={(lines.length > 1 ? 101 + i * 41 : 122) + size * 0.34}>
              {line}
            </text>
          ))}
        </g>
        <path d="M80 306h38l8 32H72z" fill="url(#yellow)" />
        <path d="M86 306q0-10 13-10t13 10" fill="url(#steel)" />
      </Art>
      <div className="contents" {...turn(parts?.lamp)}>
        <Part x={99} y={330} className={cn("scale-50 opacity-0 on:scale-100 on:opacity-100", parts ? "on:delay-100" : "on:delay-1000")}>
          <circle cx={99} cy={328} r={52} fill="#ffc85c" fillOpacity={0.16} stroke="none" />
          <circle cx={99} cy={328} r={34} fill="#ffc85c" fillOpacity={0.24} stroke="none" />
        </Part>
      </div>
      {/* The signs on the door hang on one string */}
      <div className="contents" {...turn(parts && parts.door !== "closed")}>
        <DoorSign text="Closed" size={17} color={CREAM} className="on:rotate-90 on:opacity-0" />
      </div>
      {parts && (
        <div className="contents" {...turn(parts.door === "soon")}>
          <DoorSign text="Soon" size={20} color="#ffc85c" className={IN} />
        </div>
      )}
      <div className="contents" {...turn(parts?.door === "open")}>
        <DoorSign text="Open" size={20} color="#cbdc5d" className={cn(IN, !parts && "on:delay-1000")} />
      </div>
    </div>
  );
}
