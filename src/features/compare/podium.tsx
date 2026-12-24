"use client";

import { Heart, Loader2, Plus, Puzzle, RefreshCw, Star, Tag, X, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode, type Ref } from "react";
import { Crown } from "@/components/art/compare";
import { formatMoney, type PriceView } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import type { Compared } from "@/features/products/use-compare";
import { MAX_COMPARED } from "@/lib/compare";
import { formatDate, plural } from "@/lib/format";
import type { ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Both currencies are there, and the visitor's region decides which one is shown. */
const Amount = ({ of }: { of: (price: "USD" | "BDT") => number }) => (
  <>
    <span className="in-bdt">{formatMoney(of("BDT"), "BDT")}</span>
    <span className="in-usd">{formatMoney(of("USD"), "USD")}</span>
  </>
);
const cost = (price: PriceView) => (currency: "USD" | "BDT") => price[currency].final;
const apps = (product: ProductDetail) => product.software.length || Infinity;

interface Ask {
  label: string;
  Icon: LucideIcon;
  /** The higher, the better. `null`: we can't tell yet. */
  score: (product: ProductDetail) => number | null;
  show: (product: ProductDetail) => ReactNode;
  /** The name of the winner comes before it. */
  wins: (best: ProductDetail, next: ProductDetail) => ReactNode;
  level: string;
  none?: string;
}

export const asks: Ask[] = [
  {
    label: "A low price",
    Icon: Tag,
    score: (p) => -p.price.USD.final,
    show: (p) => <Amount of={cost(p.price)} />,
    wins: (best, next) => (
      <>
        costs the least, <Amount of={(currency) => next.price[currency].final - best.price[currency].final} /> less than the next one.
      </>
    ),
    level: "They all cost the same.",
  },
  {
    label: "Good reviews",
    Icon: Star,
    // With the same stars, more reviews win.
    score: (p) => (p.rating.count ? p.rating.average + p.rating.count / 1e5 : null),
    show: (p) => (p.rating.count ? `${p.rating.average.toFixed(1)} of 5` : "No reviews yet"),
    wins: (best) => `has the best reviews: ${best.rating.average.toFixed(1)} out of 5, from ${plural(best.rating.count, "buyer")}.`,
    level: "Their reviews are just as good.",
    none: "None of them has a review yet.",
  },
  {
    label: "Loved by many",
    Icon: Heart,
    score: (p) => p.totalSales,
    show: (p) => `${p.totalSales.toLocaleString("en")} sold`,
    wins: (best) => `is the favourite so far, with ${best.totalSales.toLocaleString("en")} sold.`,
    level: "They sold just as often.",
  },
  {
    label: "Freshly updated",
    Icon: RefreshCw,
    score: (p) => Date.parse(p.updatedAt),
    show: (p) => formatDate(p.updatedAt),
    wins: (best) => `has the newest update, from ${formatDate(best.updatedAt)}.`,
    level: "They were updated at the same time.",
  },
  {
    label: "Works with more",
    Icon: Puzzle,
    score: apps,
    show: (p) => (p.software.length ? plural(p.software.length, "program") : "Any program"),
    wins: (best) => (best.software.length ? `works with the most programs: ${best.software.join(", ")}.` : "works with any program that opens the file."),
    level: "They work with just as many programs.",
  },
];

/** The place of every product, from 1. Products that are level share a place. */
export function places(ask: Ask, products: ProductDetail[]) {
  const scores = products.map((product) => ask.score(product) ?? -Infinity);
  return scores.map((score) => 1 + scores.filter((other) => other > score).length);
}

function Verdict({ ask, products }: { ask: Ask; products: ProductDetail[] }) {
  const place = places(ask, products);
  const first = products.filter((_, i) => place[i] === 1);
  if (first.length === products.length) return <>{ask.score(first[0]!) === null ? ask.none : ask.level}</>;
  if (first.length > 1) return <>{first.map(({ name }) => name).join(" and ")} share the first place.</>;
  const next = products.filter((product) => product !== first[0]).sort((a, b) => (ask.score(b) ?? -Infinity) - (ask.score(a) ?? -Infinity))[0]!;
  return (
    <>
      <span className="font-groovy font-normal">{first[0]!.name}</span> {ask.wins(first[0]!, next)}
    </>
  );
}

const tall = ["h-40 sm:h-60", "h-30 sm:h-43", "h-22 sm:h-28"];
const paint = ["from-[#ffe1a3] to-[#ffb640]", "from-[#cfccec] to-[#a19ed8]", "from-[#fcd3e1] to-[#eca3bd]"];

interface PodiumProps {
  products: ProductDetail[];
  coming: Compared | null;
  busy: boolean;
  blocks: Ref<HTMLOListElement>;
  onAdd: () => void;
  onRemove: (slug: string) => void;
}

/** Everything stands on blocks. The block of the best one is the highest, and the visitor says what "best" is. */
export function Podium({ products, coming, busy, blocks, onAdd, onRemove }: PodiumProps) {
  const [at, setAt] = useState(0);
  const ask = asks[at]!;
  const race = products.length > 1;
  const place = race ? places(ask, products) : products.map(() => 1);
  const level = place.every((one) => one === 1);
  const free = MAX_COMPARED - products.length - (coming ? 1 : 0);

  return (
    <div className="grid items-center gap-x-14 gap-y-7 lg:grid-cols-[16.5rem_1fr] xl:gap-x-20">
      {race ? (
        <fieldset className="min-w-0">
          <legend className="mb-3.5 text-[clamp(1.7rem,7vw,2.1rem)] leading-[1.05] font-bold max-lg:mx-auto max-lg:text-center">What matters most?</legend>
          <div className="flex flex-wrap justify-center gap-x-1.5 gap-y-2 sm:gap-2.5 lg:flex-col">
            {asks.map(({ label, Icon }, i) => (
              <label
                key={label}
                className="relative flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border-[2.5px] border-outline bg-[#fffaf0] px-3 text-[clamp(0.8rem,3.6vw,0.95rem)] font-bold transition-[background-color,translate] select-none hover:bg-[#ffefc4] has-checked:bg-[#ffc85c] has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:min-h-12 sm:gap-2.5 sm:px-5 sm:text-lg lg:has-checked:translate-x-3"
              >
                <input type="radio" name="matters" checked={at === i} onChange={() => setAt(i)} className="absolute inset-0 cursor-pointer opacity-0" />
                <Icon aria-hidden className="size-[1.15em] shrink-0 stroke-[2.6]" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="max-lg:text-center">
          <h2 className="text-[clamp(1.9rem,7vw,2.6rem)] leading-[1.05] font-bold text-balance">{products.length || coming ? "It needs somebody to race against" : "Nobody on the blocks yet"}</h2>
          <p className="mt-3.5 text-lg max-lg:mx-auto max-lg:max-w-md">{products.length || coming ? "Put something next to it, and we'll show you where they differ." : "Put two or three products on them, and we'll show you where they differ."}</p>
          <Button size="lg" className="mt-6 max-lg:hidden" onClick={onAdd}>
            <Plus /> Add a product
          </Button>
        </div>
      )}

      <div className="min-w-0">
        {race && (
          // All answers lie on top of each other, so the blocks stay where they are when another one is shown.
          <p aria-live="polite" className="mx-auto mb-12 grid max-w-3xl text-center text-[clamp(1.2rem,5vw,1.45rem)] leading-snug font-semibold sm:mb-20 sm:text-[clamp(1.5rem,2.3vw,2rem)]">
            {asks.map((one, i) => (
              <span key={one.label} className={cn("self-end text-balance [grid-area:1/1]", i === at ? "animate-in duration-300 fade-in zoom-in-95" : "invisible")}>
                <Verdict ask={one} products={products} />
              </span>
            ))}
          </p>
        )}
        <ol ref={blocks} tabIndex={-1} className={cn("relative mx-auto grid outline-none max-w-[54rem] grid-cols-3 gap-x-2.5 sm:gap-x-6", !race && "pt-4")}>
          {products.map((product, i) => {
            const rank = Math.min(place[i]!, 3) - 1;
            return (
              <li key={product.id} style={{ ...huedStyle(product.hue), gridColumn: i + 1 }} className="hued row-[1/3] grid min-w-0 animate-in grid-rows-subgrid gap-y-0 duration-500 slide-in-from-top-6 fade-in">
                <div className="flex flex-col justify-end px-0.5 sm:px-3">
                  <div className="relative">
                    {race && !level && rank === 0 && <Crown className="absolute bottom-full left-1/2 z-10 mb-[-7%] w-[46%] -translate-x-1/2 animate-in duration-500 slide-in-from-top-10 fade-in" />}
                    <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden className="block rounded-t-[0.9rem] border-[3px] border-b-0 border-outline bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-1 pb-1.5 sm:rounded-t-[1.5rem] sm:p-2.5 sm:pb-3.5">
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-[0.55rem] border-[2.5px] border-outline bg-stage sm:rounded-[0.95rem] sm:border-[3px]">
                        <Image src={product.thumbnail} alt="" fill sizes="(min-width: 640px) 250px, 32vw" className="object-cover" />
                      </span>
                    </Link>
                    <button
                      type="button"
                      aria-label={`Remove ${product.name} from the comparison`}
                      disabled={busy}
                      onClick={() => onRemove(product.slug)}
                      className="absolute -top-3 -right-1.5 z-10 grid size-9 place-items-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] transition-[background-color,scale] hover:scale-108 hover:bg-[#ffc85c] sm:-top-3.5 sm:-right-3.5 sm:size-10"
                    >
                      <X aria-hidden className="size-4.5 stroke-3" />
                    </button>
                  </div>
                  <div className={cn("relative -mx-0.5 flex flex-col items-center justify-center gap-1 border-[3px] border-b-0 border-outline bg-linear-to-b px-1 text-center transition-[height] duration-600 ease-[cubic-bezier(0.3,1.35,0.5,1)] motion-reduce:transition-none sm:-mx-3 sm:gap-2", tall[race ? rank : 2], race && !level ? paint[rank] : paint[1])}>
                    <span aria-hidden className="absolute inset-x-0 top-0 h-2 border-b-[2.5px] border-outline bg-white/45 sm:h-3" />
                    {race && (
                      <span className="mt-1 font-groovy text-[clamp(1.6rem,8vw,2.2rem)] leading-none sm:text-6xl">
                        {level ? "=" : place[i]}
                        <span className="sr-only">{level ? " level" : " on the podium"}</span>
                      </span>
                    )}
                    <span className="mt-1 text-[clamp(0.8rem,3.7vw,1rem)] leading-tight font-bold tabular-nums sm:mt-0 sm:text-xl">{ask.show(product)}</span>
                  </div>
                </div>
                <div className="px-0.5 pt-9 text-center sm:px-2 sm:pt-12">
                  <h3 className="text-[clamp(0.85rem,3.9vw,1rem)] leading-tight font-bold break-words sm:text-xl">
                    <Link href={`/products/${product.slug}`} className="underline-offset-4 hover:underline">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[0.8rem] leading-snug text-dim sm:text-base">by {product.seller.name}</p>
                </div>
              </li>
            );
          })}
          {coming && (
            <li style={{ gridColumn: products.length + 1 }} className="row-[1/3] grid min-w-0 grid-rows-subgrid gap-y-0">
              <div className="flex flex-col justify-end">
                <span className="relative mx-1 block aspect-[4/3] animate-pulse overflow-hidden rounded-t-[0.9rem] border-[3px] border-b-0 border-outline sm:mx-3 sm:rounded-t-[1.5rem]">
                  <Image src={coming.thumbnail} alt="" fill sizes="(min-width: 640px) 250px, 32vw" className="object-cover" />
                </span>
                <div className={cn("grid place-items-center border-[3px] border-b-0 border-outline bg-linear-to-b", tall[2], paint[1])}>
                  <Loader2 aria-label="Loading" className="size-7 animate-spin sm:size-9" />
                </div>
              </div>
              <p className="px-0.5 pt-9 text-center text-[clamp(0.85rem,3.9vw,1rem)] leading-tight font-bold sm:pt-12 sm:text-xl">{coming.name}</p>
            </li>
          )}
          {Array.from({ length: free }, (_, i) => (
            <li key={`free-${i}`} style={{ gridColumn: MAX_COMPARED - free + i + 1 }} className="row-[1/3] grid min-w-0 grid-rows-subgrid gap-y-0">
              <button type="button" aria-disabled={busy} onClick={onAdd} className="group flex flex-col justify-end text-center">
                <span className="mx-1 grid aspect-[4/3] place-items-center rounded-t-[0.9rem] border-[3px] border-b-0 border-dashed border-outline/45 transition-colors group-hover:border-outline group-hover:bg-[#ffefc4] sm:mx-3 sm:rounded-t-[1.5rem]">
                  <span className="grid size-11 place-items-center rounded-full border-[3px] border-outline bg-pop transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-110 group-hover:rotate-90 sm:size-16">
                    <Plus aria-hidden className="size-6 stroke-3 sm:size-8" />
                  </span>
                </span>
                <span className={cn("grid place-items-center border-[3px] border-b-0 border-outline bg-linear-to-b from-[#fffaf0] to-[#efe3cd] px-1 text-[clamp(0.8rem,3.7vw,1rem)] leading-tight font-bold sm:text-lg", products.length ? tall[2] : tall[[1, 0, 2][i]!])}>
                  Add a product
                </span>
              </button>
            </li>
          ))}
          {/* The plank the blocks stand on. It is on the line between the two rows. */}
          <li aria-hidden className="pointer-events-none col-span-full row-start-2 -mx-2 h-6 self-start rounded-lg border-[3px] border-outline bg-[linear-gradient(#f6d6a5_7px,var(--outline)_7px_9.5px,#e9b878_9.5px)] sm:-mx-6 sm:h-8 sm:rounded-xl" />
        </ol>
      </div>
    </div>
  );
}
