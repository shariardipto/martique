import Link from "next/link";
import type { CSSProperties } from "react";
import { Factory, SmallFactory } from "@/components/art/factory";
import { Fold, PencilRocket, Planet } from "@/components/art/people";
import { ProductArt } from "@/components/art/objects";
import { Cloud, SideStars, Stars } from "@/components/art/scenery";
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

/** Products that float past. Each one opens its shelf. */
const floating: { kind: ObjectKind; x: number; y: number; width: number; turn: number; seconds: number }[] = [
  { kind: "tiles", x: 168, y: 226, width: 128, turn: -14, seconds: 6 },
  { kind: "poster", x: 74, y: 430, width: 122, turn: 10, seconds: 7 },
  { kind: "brackets", x: 1024, y: 1176, width: 112, turn: 9, seconds: 6.5 },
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
    <section className="night relative z-1 -mt-18 overflow-x-clip bg-stage lg:h-[95.2vw]">
      {/* The sky */}
      <div className="absolute inset-x-0 top-0 h-[46rem] lg:h-[62vw]">
        <Stars className="hidden lg:block" />
        <div className="lg:hidden">
          <SideStars />
        </div>
      </div>

      {/* Computers: rainbow and factory, clouds and friends. The factory reaches into the next section. */}
      <Factory className="absolute inset-x-0 top-0 hidden w-full lg:block" />
      <Cloud className="absolute hidden lg:block" style={at(-52, 70, 330)} />
      <Cloud tone="orange" className="absolute hidden lg:block" style={at(1196, 280, 300)} />
      <Planet className="absolute hidden motion-safe:animate-[bob_8s_ease-in-out_infinite] lg:block" style={at(352, 74, 138)} />
      <PencilRocket className="absolute hidden motion-safe:animate-[bob_6s_ease-in-out_infinite] lg:block" style={at(150, 600, 250)} />
      <Fold className="absolute hidden lg:block" style={at(1196, 690, 186)} />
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
        <SmallFactory className="w-full" />
        <p className="absolute top-[2.2%] left-0 w-[58%] pl-5 text-lg font-medium sm:pl-10 sm:text-xl">Templates, kits, code, books and art. Pay once, and it&apos;s yours to keep.</p>
        <PencilRocket className="absolute top-[9.6%] left-[36%] hidden w-[24%] motion-safe:animate-[bob_6s_ease-in-out_infinite] sm:block" />
        <Fold className="absolute top-[25.3%] left-[9%] w-[27%]" />
      </div>
    </section>
  );
}
