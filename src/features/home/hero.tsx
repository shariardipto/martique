import Link from "next/link";
import type { CSSProperties } from "react";
import { Chimney, Factory, Needle, PaintStream, PaintTube, SmallFactory, ValveWheel } from "@/components/art/factory";
import { Fold, Planet } from "@/components/art/people";
import { ProductArt } from "@/components/art/objects";
import { Rider } from "@/components/art/rider";
import { Cloud, SideStars, Stars } from "@/components/art/scenery";
import { LayeredTitle } from "@/components/art/title";
import { BeltDrive, Cogs } from "@/components/art/tools";
import { SearchForm } from "@/components/shared/search-form";
import { Button } from "@/components/ui/button";
import { assetTypes, type ObjectKind } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Mixing, Surprise, type Prize } from "./factory";

/*
 * On computers the whole scene is one drawing, 1440 wide and 1800 tall. Everything in it is placed in those units, as a share of the
 * drawing itself and never of the window: a window also counts its scrollbar, and then the pieces no longer meet.
 */
const place = (wide: number, high: number) => (x: number, y: number, width: number, height?: number): CSSProperties => ({
  left: `${((x / wide) * 100).toFixed(3)}%`,
  top: `${((y / high) * 100).toFixed(3)}%`,
  width: `${((width / wide) * 100).toFixed(3)}%`,
  ...(height && { height: `${((height / high) * 100).toFixed(3)}%` }),
});
const at = place(1440, 1800);
/** The same for the drawing of phones and tablets. */
const near = place(534, 872);

/** Products that float past. Each one opens its shelf. The one that `hangs` swings on two strings from the pipe of the factory. */
const floating: { kind: ObjectKind; x: number; y: number; width: number; turn: number; seconds: number; hangs?: boolean }[] = [
  { kind: "tiles", x: 128, y: 236, width: 128, turn: -14, seconds: 6 },
  { kind: "poster", x: 74, y: 430, width: 122, turn: 10, seconds: 7 },
  { kind: "brackets", x: 554, y: 1306, width: 116, turn: -6, seconds: 6, hangs: true },
  { kind: "book", x: 1220, y: 500, width: 122, turn: 11, seconds: 7.5 },
  { kind: "browser", x: 1184, y: 164, width: 126, turn: 8, seconds: 5.5 },
];

function Floating() {
  return floating.map(({ kind, x, y, width, turn, seconds, hangs }) => {
    const { slug, name } = assetTypes.find(({ object }) => object === kind)!;
    return (
      <Link
        key={kind}
        href={`/explore?category=${slug}`}
        aria-label={name}
        style={{ ...at(x, y, width), "--turn": `${turn}deg`, animationDuration: `${seconds}s`, ...(hangs && { animationName: "sway", transformOrigin: "50% -40%" }) } as CSSProperties}
        className="floating group absolute hidden rounded-xl lg:block"
      >
        {hangs && (
          <svg aria-hidden viewBox="0 0 116 48" className="absolute bottom-[87%] left-0 w-full" fill="none" stroke="var(--char)" strokeWidth={2.6}>
            <path d="M34 0L20 48M82 0L96 48" />
          </svg>
        )}
        <ProductArt kind={kind} className={cn("relative w-full transition-transform duration-300", hangs ? "group-hover:scale-105" : "group-hover:scale-112")} />
        <span className="absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-full bg-cream px-3 py-1 text-sm font-semibold whitespace-nowrap text-char opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          {name}
        </span>
      </Link>
    );
  });
}

export function Hero({ prizes }: { prizes: Prize[] }) {
  return (
    <section className="night @container relative z-1 -mt-18 overflow-x-clip bg-stage lg:aspect-[1440/1370]">
      {/* The sky */}
      <div className="absolute inset-x-0 top-0 h-[46rem] lg:h-[65%]">
        <Stars className="hidden lg:block" />
        <div className="lg:hidden">
          <SideStars />
        </div>
      </div>

      {/* Computers: rainbow and factory, clouds and friends. The factory reaches into the next section. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden aspect-[1440/1800] lg:block [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        <Factory className="absolute inset-0 w-full" />
        <BeltDrive style={at(254, 1322, 172)} />
        <Cogs style={at(890, 1318, 130)} />
        <Cloud className="absolute" style={at(-52, 70, 330)} />
        <Cloud tone="orange" className="absolute" style={at(1196, 280, 300)} />
        <Planet className="absolute motion-safe:animate-[bob_8s_ease-in-out_infinite]" style={at(352, 74, 138)} />
        <Rider className="absolute" style={at(56, 632, 372)} />
        <Fold className="absolute" style={at(1196, 690, 186)} />
        <Chimney className="absolute origin-bottom-right motion-safe:animate-[breathe_3.6s_ease-in-out_infinite]" style={at(526, 976, 180)} />
        <PaintTube className="absolute" style={at(822, 1226, 236)} />
        <Needle className="absolute motion-safe:animate-[needle_2.6s_ease-in-out_infinite]" style={at(676, 1238, 40)} />
        <PaintStream className="absolute" style={at(128, 1551, 28, 92)} />
        <ValveWheel className="absolute motion-safe:animate-[spin_16s_linear_infinite]" style={at(100, 1410, 84)} />
        <Floating />
        <p className="absolute text-[1.32cqw] leading-[1.45] font-medium" style={at(132, 912, 240)}>
          Templates, kits, code, books and art. Pay once, download straight away, and it&apos;s yours to keep.
        </p>
        <Mixing style={at(156, 1040, 420)} />
        <Surprise prizes={prizes} style={at(1158, 1322, 214)} sign="-left-[64%] w-[61%]" card="right-[105%] bottom-[66%] max-[1360px]:bottom-[73%]" />
      </div>

      {/* The words */}
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-5 pt-30 text-center sm:max-w-3xl lg:absolute lg:inset-x-0 lg:top-0 lg:max-w-none lg:px-0 lg:pt-[7.8vw]">
        <p className="text-lg font-semibold sm:text-xl lg:text-[1.7vw]">By independent creators</p>
        <LayeredTitle top="Martique" bottom="Digital Marketplace" size={[236, 92]} gap={44} className="mt-2 w-[94%] lg:mt-[-0.6vw] lg:w-[53vw]" />
        <SearchForm className="mt-9 w-full max-w-lg sm:mt-12 lg:mt-[1.2vw] lg:max-w-[max(32rem,35.5vw)]" />
        <Button asChild variant="outline" className="mt-6 h-16 px-9 text-xl lg:mt-[1.6vw] lg:h-[5.4vw] lg:px-[3vw] lg:text-[1.9vw]">
          <Link href="/explore">Explore products</Link>
        </Button>
      </div>

      {/* Phones and tablets */}
      <div className="relative mt-7 aspect-[534/872] lg:hidden">
        <SmallFactory className="absolute inset-0 w-full" />
        <p className="absolute top-[2%] left-0 w-[62%] pl-5 text-lg font-medium max-[359px]:text-base sm:w-[58%] sm:pl-10 sm:text-xl">Templates, kits, code, books and art. Pay once, and it&apos;s yours to keep.</p>
        <BeltDrive style={near(104, 666, 172)} />
        <Rider className="absolute top-[21.3%] left-[4%] w-[56%] sm:top-[13.6%]" />
        <Needle className="absolute motion-safe:animate-[needle_2.6s_ease-in-out_infinite]" style={near(434, 538, 36)} />
        <PaintStream className="absolute" style={near(22, 736, 24, 72)} />
        <Mixing style={near(19, 414.5, 396)} />
        <Surprise narrow prizes={prizes} style={near(396, 666, 120)} sign="-left-[127%] w-[128%]" card="right-[107%] bottom-[7%]" />
      </div>
    </section>
  );
}
