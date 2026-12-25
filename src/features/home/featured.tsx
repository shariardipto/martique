import Image from "next/image";
import Link from "next/link";
import { CartonBack, CartonFlap, Cleats, Closed, Feet, Lift, Packer, Posts, Rail, Seal } from "@/components/art/line";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { CompareButton, WishlistButton } from "@/features/products/card-actions";
import { huedStyle } from "@/features/products/product-card";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Swipe } from "./swipe";

/**
 * The end of the factory: open cartons ride out of the packer, a lift takes them down to a second belt. Scrolling moves the belts (`.line` in globals.css).
 * On computers one unit (`--u`) is 1/1440 of the window, like in the factory above. On phones and tablets there is one belt that you swipe, and a unit is 1/350 of a carton.
 */
export function PackingLine({ products }: { products: Product[] }) {
  const two = products.length > 3;
  return (
    <div className="line relative [--u:calc(min(70vw,21rem)/350)] lg:mx-auto lg:w-[calc(var(--u)*1180)] lg:pb-[calc(var(--u)*64)] lg:[--u:calc(100vw/1440)]">
      <div className="relative">
        {two && <Posts className="inset-x-0 top-1/2 -bottom-[calc(var(--u)*50)] hidden lg:block" />}
        {two && <Rail className="bottom-1/2 hidden lg:block" />}
        <Rail className="bottom-0" />
        <Cleats className={cn("line-one -left-[100vw] hidden w-[300vw] lg:block", two ? "bottom-[calc(50%+var(--u)*48)]" : "bottom-[calc(var(--u)*48)]")} />
        {two && <Cleats className="line-two bottom-[calc(var(--u)*48)] -left-[100vw] hidden w-[300vw] lg:block" />}
        {two && (
          <div aria-hidden className="line-two pointer-events-none absolute bottom-[calc(var(--u)*55)] -left-[calc(var(--u)*230)] hidden w-[calc(var(--u)*190)] lg:block">
            <Closed className="w-full" />
          </div>
        )}
        <Swipe count={products.length} what="featured products">
          {/* Cartons only show between the two machines. */}
          <div className="relative w-max overflow-x-clip lg:w-auto lg:overflow-visible">
            <div className="[clip-path:inset(-10%_calc(50vw-var(--u)*211)_0)] lg:[clip-path:inset(-10%_calc(var(--u)*-36)_0)]">
              <ul className="line-swipe relative flex w-max gap-x-[calc(var(--u)*66)] px-[calc(50vw-var(--u)*175)] lg:grid lg:w-auto lg:auto-rows-fr lg:grid-cols-3 lg:gap-x-[calc(var(--u)*65)] lg:px-0">
                <Cleats className="inset-x-0 bottom-[calc(var(--u)*48)] lg:hidden" />
                {products.map((product, index) => {
                  const second = index > 2;
                  return (
                    <li key={product.id} style={huedStyle(product.hue)} className="hued relative w-[calc(var(--u)*350)] shrink-0 snap-center pt-[calc(var(--u)*44)] pb-[calc(var(--u)*56)] lg:w-auto">
                      <div className={cn("relative h-full", second ? "line-two" : "line-one")}>
                        <Carton product={product} second={second} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Packer className="top-[calc(var(--u)*19)] bottom-0 left-[calc(50vw-var(--u)*359)] lg:hidden" />
            <Lift single className="top-[calc(var(--u)*19)] right-[calc(50vw-var(--u)*359)] bottom-0 lg:hidden" />
          </div>
        </Swipe>
        <Packer className={cn("top-[calc(var(--u)*19)] -left-[calc(var(--u)*184)] hidden lg:block", two ? "bottom-1/2" : "bottom-0")} />
        {two && <Lift className="top-[calc(var(--u)*19)] -right-[calc(var(--u)*184)] bottom-0 hidden lg:block" />}
      </div>
      <Feet className="absolute bottom-0 left-1/2 hidden w-screen -translate-x-1/2 lg:block" />
    </div>
  );
}

const hop = "origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover:-translate-y-[4.5%] group-hover:-rotate-[1.5deg]";

/** One featured product. It comes up out of an open carton, and the carton says what it is. */
function Carton({ product, second }: { product: Product; second: boolean }) {
  const { average, count } = product.rating;
  const href = `/products/${product.slug}`;
  const rise = second ? "boxed-two" : "boxed-one";
  return (
    <article className="group @container relative flex h-full flex-col">
      <div className="relative mx-[calc(var(--u)*22)]">
        <CartonBack className="absolute -inset-x-[calc(var(--u)*22)] -bottom-[calc(var(--u)*2)] w-[calc(var(--u)*350)]" />
        <div className={cn("relative", rise)}>
          <div className={hop}>
            <div className="rounded-t-[calc(var(--u)*24)] border-[3px] border-b-0 border-char bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] -mb-[calc(var(--u)*24)] p-[calc(var(--u)*11)] pb-[calc(var(--u)*40)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--u)*14)] border-[3px] border-char bg-stage">
                <Image src={product.thumbnail} alt="" fill sizes="(min-width: 1024px) 23vw, 300px" className="object-cover" />
              </div>
            </div>
            <div aria-hidden className="absolute -top-[calc(var(--u)*22)] -left-[calc(var(--u)*28)] grid w-[calc(var(--u)*92)] place-items-center transition-transform duration-500 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover:scale-110 group-hover:-rotate-12">
              <Seal className="col-start-1 row-start-1 w-full" />
              <span className="col-start-1 row-start-1 text-center font-groovy text-[calc(var(--u)*23)] leading-none">{count ? average.toFixed(1) : "New"}</span>
            </div>
          </div>
        </div>
        {/* Moves like the picture, but lies above the link that covers the whole carton. */}
        <div className={cn("pointer-events-none absolute inset-0 z-10", rise)}>
          <div className={cn("size-full", hop)}>
            <div className="pointer-events-auto absolute top-[calc(var(--u)*20)] right-[calc(var(--u)*20)] flex gap-1.5">
              <CompareButton product={product} />
              <WishlistButton product={product} />
            </div>
          </div>
        </div>
      </div>
      <div className="relative flex flex-1 flex-col rounded-b-[calc(var(--u)*8)] border-[3px] border-char bg-surface px-[calc(var(--u)*20)] pt-[calc(var(--u)*46)] pb-[calc(var(--u)*18)] group-has-[a:focus-visible]:outline-3 group-has-[a:focus-visible]:outline-offset-3 group-has-[a:focus-visible]:outline-brand">
        <CartonFlap className="absolute -inset-x-[3px] -top-[3px] w-[calc(100%+6px)]" />
        <span className="absolute top-[calc(var(--u)*7)] right-[calc(var(--u)*18)] text-[max(0.75rem,calc(var(--u)*12.5))] font-bold tracking-wide">{product.fileType}</span>
        <div className="flex items-center justify-between gap-1 text-[max(0.875rem,calc(var(--u)*14.5))] text-dim">
          <Link href={`/explore?category=${product.category.slug}`} className="relative z-10 -my-1 truncate py-1 underline-offset-4 hover:underline">
            {product.category.name}
          </Link>
          {count > 0 && (
            <span className="shrink-0">
              <span className="sr-only">Rated {average.toFixed(1)} out of 5 from </span>
              {count} {count === 1 ? "review" : "reviews"}
            </span>
          )}
        </div>
        <h3 className="mt-0.5 line-clamp-2 wrap-anywhere text-[max(1.15rem,calc(var(--u)*21))] leading-tight font-bold">
          <Link href={href} title={product.name} className="outline-none after:absolute after:inset-x-0 after:-top-[calc(var(--u)*260)] after:bottom-0">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 truncate text-[max(0.95rem,calc(var(--u)*16))] text-dim">by {product.seller.name}</p>
        <div className="mt-auto flex items-end justify-between gap-2 @max-[15rem]:flex-col @max-[15rem]:items-stretch pt-[calc(var(--u)*14)]">
          <Price price={product.price} className="min-w-0 text-[max(1.2rem,calc(var(--u)*21))] leading-none *:flex-wrap-reverse *:gap-y-1" />
          <Button asChild variant="outline" size="sm" className="relative z-10 shrink-0 lg:h-[max(2.25rem,calc(var(--u)*36))] lg:text-[max(0.875rem,calc(var(--u)*14.5))]">
            <Link href={href} tabIndex={-1} aria-label={`View details of ${product.name}`}>
              View details
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
