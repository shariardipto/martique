"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Ball, BallMachine, MixingDesk, SurpriseSign } from "@/components/art/factory";
import { Price } from "@/components/shared/price";
import { huedStyle } from "@/features/products/product-card";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BRAND_HUE, setHue } from "@/theme/hue";

/* The two things in the factory that visitors can use. */

/** What Bit mixes, one after the other. Between 150 and 235 one of the four paints turns brown, so those are left out. */
const mixes: [hue: number, name: string][] = [
  [300, "Sweet grape!"],
  [130, "Fresh lime!"],
  [350, "Bubblegum!"],
  [255, "Ocean blue!"],
  [95, "Lemon time!"],
  [BRAND_HUE, "Good old orange!"],
];

const REST = [2, -14, 9, -6];
const anyLevels = () => REST.map(() => Math.round(Math.random() * 38) - 16);

/** Pull Bit's lever, and he mixes a new colour for the whole page. */
export function Mixing({ className, style }: { className?: string; style?: CSSProperties }) {
  const box = useRef<HTMLButtonElement>(null);
  const [levels, setLevels] = useState(REST);
  const [count, setCount] = useState(0);
  const [pulled, setPulled] = useState(false);
  const [awake, setAwake] = useState(false);
  const mix = count ? mixes[(count - 1) % mixes.length]! : null;

  // Now and then Bit blinks and the sliders move. A short move once in a while costs next to nothing, a drawing that never rests does.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let shut: ReturnType<typeof setTimeout>;
    const live = setInterval(() => {
      if (document.hidden || !box.current?.checkVisibility() || box.current.closest("[data-away]")) return;
      setLevels(anyLevels());
      setAwake(true);
      shut = setTimeout(() => setAwake(false), 700);
    }, 4600);
    return () => {
      clearInterval(live);
      clearTimeout(shut);
    };
  }, []);

  useEffect(() => {
    if (!pulled) return;
    const back = setTimeout(() => setPulled(false), 950);
    return () => clearTimeout(back);
  }, [pulled]);

  // The colour belongs to this page.
  const mixed = count > 0;
  useEffect(() => (mixed ? () => setHue(BRAND_HUE) : undefined), [mixed]);

  const pull = () => {
    if (pulled) return;
    setPulled(true);
    setLevels(anyLevels());
    setHue(mixes[count % mixes.length]![0]);
    setCount(count + 1);
  };

  return (
    <div className={cn("absolute", className)} style={style}>
      <button ref={box} type="button" onClick={pull} aria-label="Pull the lever to mix a new colour for this page" data-turn={pulled || awake ? "on" : "off"} className="group block w-full rounded-3xl">
        <MixingDesk levels={levels} pulled={pulled} className="block w-full transition-transform duration-300 group-hover:-translate-y-[1.2%]" />
      </button>
      <p
        key={count}
        role="status"
        className="pointer-events-none absolute bottom-[86%] left-[43%] origin-bottom-left animate-[pop-in_380ms_cubic-bezier(.3,1.6,.5,1)] rounded-2xl rounded-bl-none border-[2.5px] border-char bg-[#fffaf0] px-3 py-1 text-[max(0.85rem,1cqw)] font-semibold max-[359px]:px-2 max-[359px]:text-xs whitespace-nowrap text-char"
      >
        {mix ? (
          mix[1]
        ) : (
          <>
            <span className="pointer-coarse:hidden">Click</span>
            <span className="hidden pointer-coarse:inline">Tap</span> my lever!
          </>
        )}
      </p>
    </div>
  );
}

export type Prize = Pick<Product, "slug" | "name" | "thumbnail" | "hue" | "price">;

/** Turn the crank, and out comes a product. `sign` and `card` say where they stand, seen from the machine. A `narrow` place has room for one of the two. */
export function Surprise({ prizes, sign, card, narrow, className, style }: { prizes: Prize[]; sign: string; card: string; narrow?: boolean; className?: string; style?: CSSProperties }) {
  const [turns, setTurns] = useState(0);
  const [prize, setPrize] = useState<Prize | null>(null);

  const turn = () => {
    const others = prizes.filter(({ slug }) => slug !== prize?.slug);
    setPrize(others[Math.floor(Math.random() * others.length)] ?? prizes[0]!);
    setTurns(turns + 1);
  };

  if (!prizes.length)
    return (
      <div className={cn("absolute", className)} style={style}>
        <BallMachine turns={0} className="block w-full" />
      </div>
    );
  return (
    <div className={cn("absolute", className)} style={style}>
      <button type="button" onClick={turn} aria-label="Turn the crank and get a surprise product" className="group block w-full rounded-[2rem]">
        <BallMachine turns={turns} className="block w-full" />
        <span className={cn("absolute bottom-[0.5%] transition duration-200 group-hover:-rotate-3", sign, narrow && prize && "scale-50 opacity-0")}>
          <SurpriseSign className="block w-full" />
        </span>
      </button>
      {prize && (
        <div key={turns} style={huedStyle(prize.hue)} className="hued">
          <span aria-hidden className="toss pointer-events-none absolute inset-0">
            <Ball className="absolute bottom-[4%] left-[37%] w-[20%]" />
          </span>
          <div role="status" className={cn("present absolute z-10", card)}>
            <Link
              href={`/products/${prize.slug}`}
              className="sticker group/prize flex w-[max(13.5rem,17cqw)] max-[359px]:w-49 items-center gap-3 rounded-2xl bg-surface p-2 pr-3 text-[max(0.95rem,1.05cqw)] leading-tight text-char"
            >
              <Image src={prize.thumbnail} alt="" width={160} height={120} className="aspect-4/3 w-[38%] shrink-0 rounded-lg border-[2.5px] border-char object-cover" />
              <span className="min-w-0">
                <span className="sr-only">You got: </span>
                <span className="brush-room line-clamp-2 font-bold">
                  <span className="brush-hover">{prize.name}</span>
                </span>
                <Price price={prize.price} className="mt-1 block [&_s]:hidden" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
