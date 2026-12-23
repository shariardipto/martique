import Link from "next/link";
import type { CSSProperties } from "react";
import { Bit, Fold, PencilRocket, Planet } from "@/components/art/people";
import { ProductArt } from "@/components/art/objects";
import { INK, SAND } from "@/components/art/kit";
import { Ribbon, type Point } from "@/components/art/ribbon";
import { Cloud, Machine, SideStars, SmallFactory, Stars } from "@/components/art/scenery";
import { LayeredTitle } from "@/components/art/title";
import { SearchForm } from "@/components/shared/search-form";
import { Button } from "@/components/ui/button";
import { assetTypes, type ObjectKind } from "@/lib/catalog";

/*
 * On computers the whole scene is one drawing, 1440 wide and 1370 tall. Everything in it is placed in those units,
 * and one unit is 1/1440 of the window, so it looks the same on every screen.
 */
const u = (value: number) => `${((value / 1440) * 100).toFixed(3)}vw`;
const at = (x: number, y: number, width: number): CSSProperties => ({ left: u(x), top: u(y), width: u(width) });

/** The big rainbow: under the title, round the bend and into the funnel. */
const skyRibbon: Point[] = [[-90, 120], [70, 330], [270, 510], [520, 590], [760, 584], [945, 582], [1010, 599], [1058, 647], [1075, 712], [1058, 777], [1010, 825], [925, 882], [840, 939], [803, 976], [790, 1026], [803, 1076], [840, 1113], [890, 1126], [980, 1126], [1070, 1125], [1154, 1124]];

/** Products that float past. Each one opens its shelf. */
const floating: { kind: ObjectKind; x: number; y: number; width: number; turn: number; seconds: number }[] = [
  { kind: "tiles", x: 168, y: 226, width: 128, turn: -14, seconds: 6 },
  { kind: "poster", x: 74, y: 430, width: 122, turn: 10, seconds: 7 },
  { kind: "brackets", x: 1046, y: 640, width: 120, turn: 9, seconds: 6.5 },
  { kind: "book", x: 1220, y: 500, width: 122, turn: 11, seconds: 7.5 },
  { kind: "browser", x: 1062, y: 176, width: 126, turn: 8, seconds: 5.5 },
];

function Floating() {
  return floating.map(({ kind, x, y, width, turn, seconds }) => {
    const { slug, name } = assetTypes.find(({ object }) => object === kind)!;
    return (
      <Link
        key={kind}
        href={`/explore?category=${slug}`}
        aria-label={name}
        style={{ ...at(x, y, width), "--turn": `${turn}deg`, animationDuration: `${seconds}s` } as CSSProperties}
        className="floating group absolute hidden rounded-xl lg:block"
      >
        <ProductArt kind={kind} className="w-full transition-transform duration-300 group-hover:scale-112" />
        <span className="absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-full bg-cream px-3 py-1 text-sm font-semibold whitespace-nowrap text-char opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          {name}
        </span>
      </Link>
    );
  });
}

export function Hero() {
  return (
    <section className="night relative -mt-18 overflow-x-clip bg-stage lg:h-[95.2vw]">
      {/* The sky */}
      <div className="absolute inset-x-0 top-0 h-[46rem] lg:h-[62vw]">
        <Stars className="hidden lg:block" />
        <div className="lg:hidden">
          <SideStars />
        </div>
      </div>

      {/* Computers: rainbow, clouds, factory */}
      <svg viewBox="0 0 1440 1370" aria-hidden fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute inset-0 hidden size-full lg:block">
        <path d="M-10 1088C150 1082 300 1086 430 1050c84-24 96-62 40-92-54-30-10-66 130-70 300-10 620 22 850 2V1380H-10z" fill={SAND} />
        <Ribbon id="sky-b" flip width={[29, 14]} wait={0.35} shade={[900, 0, 1440, 200]} points={[[838, -80], [890, 40], [946, 150], [1010, 226], [1090, 244], [1150, 190], [1176, 104], [1214, 34], [1280, 24], [1340, 78], [1400, 128], [1500, 150]]} />
        <svg y={900} width={1440} height={470} viewBox="0 0 1440 470" overflow="visible">
          <Machine>
            <g transform="translate(0 -900)">
              <Ribbon id="sky-a" width={[52, 31]} shade={[60, 300, 1080, 900]} points={skyRibbon} />
            </g>
          </Machine>
        </svg>
      </svg>
      <Cloud className="absolute hidden lg:block" style={at(-52, 70, 330)} />
      <Cloud tone="orange" className="absolute hidden lg:block" style={at(1196, 280, 300)} />
      <Planet className="absolute hidden motion-safe:animate-[bob_8s_ease-in-out_infinite] lg:block" style={at(352, 74, 138)} />
      <PencilRocket className="absolute hidden motion-safe:animate-[bob_6s_ease-in-out_infinite] lg:block" style={at(150, 600, 250)} />
      <Fold className="absolute hidden lg:block" style={at(1130, 690, 186)} />
      <Bit className="absolute hidden lg:block" style={at(172, 1116, 112)} />
      <Floating />

      {/* The words */}
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-5 pt-30 text-center sm:max-w-3xl lg:absolute lg:inset-x-0 lg:top-0 lg:max-w-none lg:px-0 lg:pt-[8.6vw]">
        <p className="text-lg font-semibold sm:text-xl lg:text-[1.7vw]">By independent creators</p>
        <LayeredTitle top="Martique" bottom="Digital Marketplace" size={[236, 92]} className="mt-2 w-[94%] lg:mt-0 lg:w-[53vw]" />
        <SearchForm className="mt-9 w-full max-w-lg sm:mt-12 lg:mt-[1.2vw]" />
        <Button asChild variant="outline" className="mt-6 h-16 px-9 text-xl lg:mt-[1.6vw] lg:h-[5.4vw] lg:px-[3vw] lg:text-[1.9vw]">
          <Link href="/explore">Explore products</Link>
        </Button>
      </div>

      {/* Computers: a word next to the factory */}
      <p className="absolute hidden text-[1.32vw] leading-[1.45] font-medium lg:block" style={at(132, 912, 240)}>
        Templates, kits, code, books and art. Pay once, download straight away, and it&apos;s yours to keep.
      </p>

      {/* Phones and tablets */}
      <div className="relative mt-7 lg:hidden">
        <SmallFactory className="w-full overflow-visible">
          <Ribbon
            id="sky-c"
            width={[48, 35]}
            shade={[0, -200, 800, 600]}
            points={[[-200, -390], [-60, -220], [160, -130], [380, -110], [540, -104], [622, -76], [680, -20], [700, 56], [684, 132], [640, 210], [600, 290], [580, 380], [584, 470], [596, 560], [600, 662]]}
          />
        </SmallFactory>
        <p className="absolute top-[3%] left-0 w-[58%] pl-5 text-lg font-medium sm:pl-10 sm:text-xl">Templates, kits, code, books and art. Pay once, and it&apos;s yours to keep.</p>
        <PencilRocket className="absolute top-[13%] left-[36%] hidden w-[24%] motion-safe:animate-[bob_6s_ease-in-out_infinite] sm:block" />
        <Fold className="absolute top-[34%] left-[9%] w-[27%]" />
      </div>
    </section>
  );
}
