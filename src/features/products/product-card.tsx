import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { beltImage } from "@/components/art/patterns";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CompareButton, WishlistButton } from "./card-actions";

export const huedStyle = (hue: number) => ({ "--h": hue }) as CSSProperties;

/** The side of the box: the file type, and stickers that differ from box to box. A `low` box has no room for the type. */
export function BoxSide({ product, low, className }: { product: Pick<Product, "slug" | "fileType">; low?: boolean; className?: string }) {
  const look = product.slug.length % 3;
  return (
    <div aria-hidden className={cn("relative w-11 shrink-0 overflow-hidden rounded-br-lg border-l-[3px] border-outline bg-[#e3d9c6] sm:w-13", className)}>
      {!low && <span className="absolute top-3 left-1/2 -translate-x-1/2 text-xs font-bold tracking-wide [writing-mode:vertical-rl]">{product.fileType}</span>}
      <svg viewBox="0 0 44 90" fill="none" stroke="var(--char)" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" className="absolute bottom-0 left-1/2 w-11 -translate-x-1/2">
        {look === 0 && <path d="M8 44L22 20l14 24zM22 28v8M22 40v.1" fill="url(#orange)" />}
        {look === 1 && <path d="M12 18h20v26H12zM17 26h10M17 32h10M17 38h6" fill="#fff8ec" />}
        {look === 2 && <path d="M10 30a12 12 0 1 1 24 0 12 12 0 1 1-24 0zM17 30l4 4 7-8" fill="url(#pink)" />}
        <path d="M15 76V62m-5 5 5-5 5 5M29 76V62m-5 5 5-5 5 5M10 81h24" />
      </svg>
    </div>
  );
}

/** A product stands on its own box. The label says what it is, who made it and what it costs. In a narrow place the box is smaller and loses its side. */
export function ProductCard({ product, note, eager, dense }: { product: Product; note?: ReactNode; eager?: boolean; dense?: boolean }) {
  const href = `/products/${product.slug}`;
  return (
    <article style={huedStyle(product.hue)} className="hued group @container relative flex h-full flex-col focus-within:outline-none">
      <div className="relative mx-2.5 origin-bottom transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-1 @3xs:mx-4 sm:@3xs:mx-5">
        <div className="rounded-t-[1.15rem] border-[3px] border-b-0 border-outline bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-1.5 pb-2.5 @3xs:rounded-t-[1.6rem] @3xs:p-2.5 @3xs:pb-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[0.8rem] border-[3px] border-outline bg-stage @3xs:rounded-[1.05rem]">
            <Image src={product.thumbnail} alt="" fill loading={eager ? "eager" : "lazy"} sizes={dense ? "(min-width: 1280px) 380px, (min-width: 640px) 44vw, 42vw" : "(min-width: 1280px) 380px, (min-width: 640px) 44vw, 88vw"} className="object-cover" />
          </div>
        </div>
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 @3xs:top-5 @3xs:right-5 @3xs:flex-row">
          <CompareButton product={product} />
          <WishlistButton product={product} />
        </div>
      </div>
      <div className="relative flex flex-1 rounded-b-lg border-[3px] border-outline bg-surface group-has-[a:focus-visible]:outline-3 group-has-[a:focus-visible]:outline-offset-3 group-has-[a:focus-visible]:outline-brand">
        {/* Tape */}
        <span aria-hidden className="absolute -top-[3px] left-5 h-4 w-6 @3xs:left-8 @3xs:h-5 @3xs:w-7 border-[3px] border-t-0 border-outline bg-[#e3d9c6]" />
        <div className="flex min-w-0 flex-1 flex-col p-3 pt-6 @3xs:p-4 @3xs:pt-7 sm:@3xs:p-5 sm:@3xs:pt-8">
          <div className="flex flex-col gap-x-3 @3xs:flex-row @3xs:items-center @3xs:justify-between">
            <Link href={`/explore?category=${product.category.slug}`} className="relative z-10 truncate text-sm text-dim underline-offset-4 hover:underline">
              {product.category.name}
            </Link>
            <Rating {...product.rating} />
          </div>
          <h3 className="mt-1.5 line-clamp-2 min-h-[2lh] leading-tight font-bold @3xs:block @3xs:min-h-0 @3xs:truncate @3xs:text-xl">
            <Link href={href} title={product.name} className="outline-none after:absolute after:inset-0">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 truncate text-sm text-dim @3xs:text-base">by {product.seller.name}</p>
          {note && <div className="mt-3 text-[0.95rem]">{note}</div>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2.5 pt-4">
            <Price price={product.price} className="text-xl" />
            <Button asChild variant="outline" size="sm" className="relative z-10 @max-3xs:w-full">
              <Link href={href} tabIndex={-1} aria-label={`View details of ${product.name}`}>
                View details
              </Link>
            </Button>
          </div>
        </div>
        <BoxSide product={product} className="hidden @3xs:block" />
      </div>
    </article>
  );
}

/** Boxes in rows. With `belts`, every row rides on a conveyor belt across the whole window. `dense`: two in a row on phones. `children` are more places at the end. */
export function ProductGrid({ products, className, belts, dense, children }: { products: Product[]; className?: string; belts?: boolean; dense?: boolean; children?: ReactNode }) {
  return (
    <ul className={cn("grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3", belts && "belts", dense && "dense max-sm:grid-cols-2 max-sm:gap-x-3 max-sm:gap-y-7", className)} style={belts ? ({ "--belt": beltImage } as CSSProperties) : undefined}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} eager={index < 3} dense={dense} />
        </li>
      ))}
      {children}
    </ul>
  );
}
