"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductArt } from "@/components/art/objects";
import { Tube } from "@/components/art/people";
import { Price } from "@/components/shared/price";
import { Skeleton } from "@/components/ui/skeleton";
import { huedStyle } from "@/features/products/product-card";
import { assetTypes } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SHOWN, type Answers } from "./use-search-box";

const cards = "grid gap-0.5 lg:grid-cols-4 lg:gap-1";
const picture = "aspect-[4/3] w-15 shrink-0 rounded-[0.5rem] border-[2.5px] border-outline lg:w-full lg:rounded-[0.75rem]";
const shelf = "flex min-h-11 items-center gap-2 rounded-[0.8rem] px-1.25 text-[clamp(0.8rem,3.4vw,0.92rem)] leading-tight font-medium transition-[background-color,opacity] not-aria-selected:hover:bg-ink/10 sm:gap-2.5 lg:min-h-10.5";
const tile = "grid h-8.5 w-10 shrink-0 place-items-center rounded-[0.5rem] border-2 border-char bg-[oklch(0.88_0.085_var(--h))] max-[22.4rem]:hidden sm:w-11";
const chosen = "border-[2.5px] border-transparent outline-none focus-visible:border-outline aria-selected:border-outline aria-selected:bg-[#ffc85c] aria-selected:text-char";

/** The answers under a search field of the menu: products on the left, all product types beside them. On phones one is under the other. */
export default function SearchSheet({ id, at, words, types, products, all, total, old, waiting, failed, onPoint, onPick }: Answers) {
  const answer = (index: number) => ({
    id: `${id}-${index}`,
    role: "option",
    "aria-selected": at === index,
    onPointerMove: () => at !== index && onPoint(index),
    onClick: onPick,
  });
  const firstType = (old ? 0 : products.length) + (all ? 1 : 0);
  const nothing = !waiting && !failed && words && !products.length;
  return (
    <div id={id} role="listbox" aria-label={words ? `Found for ${words}` : "Popular right now"} onPointerLeave={() => onPoint(-1)} className="grid gap-2.5 lg:grid-cols-[1fr_15rem]">
      <div className="flex min-w-0 flex-col p-1 lg:px-1.5">
        {!nothing && !failed && (
          <p role="presentation" className="px-2 pt-1 pb-1.5 text-sm font-semibold text-dim lg:text-[0.95rem]">
            {words ? `Found for “${words}”` : "Popular right now"}
          </p>
        )}
        {products.length > 0 && (
          <div role="presentation" className={cards}>
            {products.map(({ id: key, slug, name, hue, thumbnail, seller, price }, i) => (
              <Link
                key={key}
                href={`/products/${slug}`}
                {...answer(i)}
                data-old={old || undefined}
                style={huedStyle(hue)}
                className={cn(chosen, "group/row flex min-h-12 items-center gap-3 rounded-[1.05rem] p-1.25 font-medium transition-opacity data-old:opacity-45 lg:flex-col lg:items-stretch lg:gap-2 lg:p-1.75")}
              >
                <Image src={thumbnail} alt="" width={240} height={180} sizes="(min-width: 64rem) 12rem, 4rem" className={cn(picture, "bg-[oklch(0.8_0.1_var(--h))] object-cover")} />
                <span className="flex min-w-0 flex-1 items-center gap-3 leading-tight lg:flex-col lg:items-start lg:gap-1.5 lg:px-1">
                  <span className="grid w-full min-w-0 flex-1 content-start">
                    <span className="line-clamp-2 lg:font-semibold">{name}</span>
                    <span className="truncate text-sm font-normal text-dim group-aria-selected/row:text-char/80">by {seller.name}</span>
                  </span>
                  <Price price={price} className="shrink-0 [&_s]:hidden" />
                </span>
              </Link>
            ))}
          </div>
        )}
        <div role="status">
          {waiting && (
            <>
              <span className="sr-only">Looking for products</span>
              <span className={cards}>
                {Array.from({ length: SHOWN }, (_, i) => (
                  <span key={i} className="flex items-center gap-3 p-1.75 lg:flex-col lg:items-stretch lg:gap-2 lg:pb-2.5">
                    <Skeleton className="aspect-[4/3] w-15 shrink-0 rounded-[0.75rem] lg:w-full" />
                    <Skeleton className="h-9 flex-1 rounded-[0.6rem] lg:h-15 lg:flex-none" />
                  </span>
                ))}
              </span>
            </>
          )}
          {failed && <p className="p-3 text-dim">Suggestions don’t load right now. Press Enter to search anyway.</p>}
          {nothing && (
            <div className="grid justify-items-center px-3 pt-3 pb-5 text-center lg:pt-9">
              <Tube className="h-28 w-auto" />
              <p className="mt-2 text-lg font-bold">Nothing found for “{words}”</p>
              <p className="mt-1 text-dim">
                Try another word, or{" "}
                <Link href="/finder" onClick={onPick} className="font-semibold text-ink brush">
                  let the product finder help
                </Link>
                .
              </p>
            </div>
          )}
        </div>
        {all && !waiting && (
          <Link href={all} {...answer(old ? 0 : products.length)} className={cn(chosen, "mt-auto flex h-12 items-center justify-between gap-3 rounded-full px-3 font-semibold")}>
            <span className="truncate">{words ? `See all ${total} results` : "See all products"}</span>
            <ArrowRight className="size-5 shrink-0" aria-hidden />
          </Link>
        )}
      </div>

      <div role="presentation" className="night grid content-start gap-0.5 rounded-[1.05rem] bg-stage p-1.5 max-lg:grid-cols-2">
        {assetTypes.map((type) => {
          const { slug, name, hue, object } = type;
          const fits = types.indexOf(type);
          return (
            <Link
              key={slug}
              href={`/explore?category=${slug}`}
              {...(fits < 0 ? { onClick: onPick } : answer(firstType + fits))}
              style={huedStyle(hue)}
              className={cn(chosen, shelf, types.length > 0 && fits < 0 && "opacity-55")}
            >
              <span className={tile}>
                <ProductArt kind={object} className="h-6 w-auto sm:h-6.5" />
              </span>
              {name}
            </Link>
          );
        })}
        {/* Seven types leave one place free in two rows. */}
        <Link href="/finder" onClick={onPick} style={huedStyle(300)} className={cn(chosen, shelf, "lg:hidden")}>
          <span className={tile}>
            <Tube className="h-7 w-auto" />
          </span>
          Product finder
        </Link>
      </div>
    </div>
  );
}
