"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ProductArt } from "@/components/art/objects";
import { bridgeImage } from "@/components/art/patterns";
import { Engine, Town, Wagon } from "@/components/art/scenery";
import { huedStyle } from "@/features/products/product-card";
import { assetTypes } from "@/lib/catalog";
import { BRAND_HUE, setHue } from "@/theme/hue";

/** The product types come by train. The site takes the colour of the wagon you point at. */
export function Train() {
  const track = useRef<HTMLUListElement>(null);
  useEffect(() => () => setHue(BRAND_HUE), []);
  const go = (way: 1 | -1) => track.current?.scrollBy({ left: way * Math.min(track.current.clientWidth * 0.7, 660), behavior: "smooth" });
  const arrow = "sticker absolute bottom-16 z-20 grid size-12 place-items-center rounded-full bg-cream text-char transition-transform hover:scale-110 active:scale-95 sm:size-15";
  return (
    <div className="relative">
      <Town className="absolute bottom-24 left-1/2 w-[max(100%,64rem)] -translate-x-1/2" />
      <div className="absolute inset-x-0 bottom-0 h-20 border-t-[3px] border-char bg-[#86adc6]" />
      <button type="button" aria-label="Previous types" onClick={() => go(-1)} className={`${arrow} left-3 sm:left-8`}>
        <ArrowLeft className="size-6" />
      </button>
      <button type="button" aria-label="More types" onClick={() => go(1)} className={`${arrow} right-3 sm:right-8`}>
        <ArrowRight className="size-6" />
      </button>
      <ul ref={track} onPointerLeave={() => setHue(BRAND_HUE)} className="relative z-10 flex items-end overflow-x-auto overscroll-x-contain px-[8vw] pt-14 [scrollbar-width:none]">
        <li aria-hidden className="mr-6 shrink-0">
          <Engine className="w-60 sm:w-76" />
        </li>
        {assetTypes.map(({ slug, name, hue, object }) => (
          <li key={slug} style={huedStyle(hue)} className="hued mr-5 shrink-0" onPointerEnter={() => setHue(hue)}>
            <Link href={`/explore?category=${slug}`} className="group relative block w-54 rounded-xl text-char sm:w-66">
              <ProductArt kind={object} className="relative mx-auto -mb-1.5 w-[74%] transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-3" />
              <div className="relative">
                <Wagon className="w-full" />
                <span className="absolute inset-x-[13%] top-[24%] grid h-[34%] place-items-center rounded-lg border-[3px] border-char bg-cream text-sm font-bold whitespace-nowrap sm:text-[1.05rem]">{name}</span>
              </div>
            </Link>
          </li>
        ))}
        <li aria-hidden className="w-[8vw] shrink-0" />
      </ul>
      <div aria-hidden style={{ backgroundImage: bridgeImage }} className="relative h-[190px] bg-[length:360px_190px] bg-repeat-x" />
    </div>
  );
}
