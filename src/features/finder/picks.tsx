"use client";

import { RotateCw, Scale } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TubeFace } from "@/components/art/finder";
import { EmptyState } from "@/components/shared/empty-state";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/features/products/card-actions";
import { huedStyle } from "@/features/products/product-card";
import { compareHref, useCompare } from "@/features/products/use-compare";
import { MAX_COMPARED } from "@/lib/compare";
import { messageOf } from "@/lib/forms";
import { cn } from "@/lib/utils";
import type { Answer, Talk } from "./use-tube";

/** What the keys below an answer add to the request. */
const extras = [
  { label: "Cheaper", extra: "Please keep the price low." },
  { label: "More playful", extra: "It should look playful." },
  { label: "More serious", extra: "It should look serious." },
  { label: "For beginners", extra: "I'm new to this, so keep it easy." },
];

/** One pick: the product, and why Tube took it from the shelf. A `wide` one has a row for itself. */
function Pick({ product, reason, tag, wide }: Answer["picks"][number] & { tag?: string; wide?: boolean }) {
  const href = `/products/${product.slug}`;
  return (
    <article style={huedStyle(product.hue)} className="hued sticker group relative flex h-full flex-col rounded-[1.4rem] bg-surface transition-transform duration-300 ease-out hover:-translate-y-1.5 has-[h3_a:focus-visible]:outline-3 has-[h3_a:focus-visible]:outline-offset-3 has-[h3_a:focus-visible]:outline-brand sm:rounded-[1.8rem]">
      {tag && <span className="absolute -top-4.5 left-4 z-20 -rotate-3 rounded-full border-[3px] border-outline bg-[#ffc85c] px-3.5 py-0.5 font-groovy text-lg sm:-top-5.5 sm:left-6 sm:px-5 sm:text-2xl">{tag}</span>}
      <div className={cn("grid flex-1 grid-cols-[42%_1fr]", wide && "lg:grid-cols-[40%_1fr]")}>
        <div className={cn("grid items-center rounded-tl-[1.2rem] border-r-[3px] border-outline bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-2 sm:rounded-tl-[1.6rem] sm:p-3.5", !reason && "rounded-bl-[1.2rem] sm:rounded-bl-[1.6rem]")}>
          <span className="relative block aspect-[4/3] overflow-hidden rounded-[0.6rem] border-[2.5px] border-outline bg-stage sm:rounded-[0.9rem] sm:border-[3px]">
            <Image src={product.thumbnail} alt="" fill loading={tag ? "eager" : "lazy"} sizes={wide ? "(min-width: 1024px) 480px, 42vw" : "(min-width: 1024px) 270px, 42vw"} className="object-cover" />
          </span>
        </div>
        <div className={cn("flex min-w-0 flex-col p-3 pt-4 sm:p-5", wide && "lg:p-8")}>
          <div className="flex flex-wrap items-center justify-between gap-x-3 text-sm text-dim">
            <span>{product.category.name}</span>
            <Rating {...product.rating} />
          </div>
          <h3 className={cn("mt-1 text-[clamp(1rem,4.8vw,1.25rem)] leading-tight font-bold break-words sm:text-[1.35rem]", wide && "lg:mt-2 lg:text-[2.3rem] lg:leading-[1.08]")}>
            <Link href={href} className="outline-none after:absolute after:inset-0 after:z-10">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-dim sm:text-base">by {product.seller.name}</p>
          {wide && <p className="mt-4 text-lg leading-snug max-lg:hidden">{product.shortDescription}</p>}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
            <Price price={product.price} className={cn("text-lg sm:text-xl", wide && "lg:text-3xl")} />
            <span className="relative z-20 -my-1">
              <WishlistButton product={product} />
            </span>
          </div>
        </div>
      </div>
      {reason && (
        <div className={cn("flex items-center gap-3 rounded-b-[1.2rem] border-t-[3px] border-outline bg-[#ffecbd] px-3 py-2.5 sm:gap-4 sm:rounded-b-[1.6rem] sm:px-4.5 sm:py-3.5", wide && "lg:px-7 lg:py-4.5")}>
          <TubeFace className={cn("w-10 shrink-0 self-start sm:w-13", wide && "lg:w-16")} />
          <p className={cn("text-[0.95rem] leading-snug sm:text-base sm:leading-snug", wide && "lg:text-xl lg:leading-snug")}>{reason}</p>
        </div>
      )}
    </article>
  );
}

/** What Tube found, with a reason for every product, and keys to go on from there. */
export function Picks({ talk, className }: { talk: Talk; className?: string }) {
  const { answer, error, waiting, asked, send, again, results } = talk;
  const { fill } = useCompare();
  const picks = answer?.picks ?? [];
  const best = picks.slice(0, MAX_COMPARED).map(({ product }) => product);
  const odd = picks.length % 2 === 1;

  return (
    <div ref={results} className={cn("scroll-mt-24", (answer || error) && className)}>
      {error && !waiting && (
        <div role="alert" className="sticker mx-auto grid max-w-2xl justify-items-center gap-4 rounded-3xl bg-danger-soft p-6 text-center text-danger">
          <p className="text-lg font-semibold">{messageOf(error)}</p>
          <Button variant="outline" onClick={again}>
            Try again
          </Button>
        </div>
      )}
      {answer && (
        <div className={cn("transition-opacity duration-300", waiting && "pointer-events-none opacity-45")} aria-busy={waiting}>
          {picks.length ? (
            <>
              <div className="mx-auto flex max-w-3xl items-center justify-center gap-5 sm:gap-7">
                <TubeFace happy className="w-18 shrink-0 self-start sm:w-28" />
                <div className="day relative rounded-3xl border-[3px] border-outline bg-[#fffaf0] px-4 py-3 text-[1.05rem] leading-snug font-semibold sm:px-7 sm:py-5 sm:text-2xl sm:leading-snug">
                  <svg viewBox="0 0 30 34" aria-hidden className="absolute top-6 -left-[25px] w-[28px] fill-[#fffaf0] sm:top-9">
                    <path d="M30 3Q12 14 2 17q12 4 28 14" stroke="var(--outline)" strokeWidth={3} strokeLinejoin="round" />
                  </svg>
                  {answer.source === "ai" ? answer.summary || "This is what I found for you." : "I'm a bit busy right now, so these come from a normal search."}
                </div>
              </div>
              <ul className="mt-12 grid gap-x-7 gap-y-8 sm:mt-16 sm:gap-y-10 lg:grid-cols-2">
                {picks.map(({ product, reason }, i) => (
                  <li key={product.id} style={{ animationDelay: `${i * 90}ms` }} className={cn("animate-in fill-mode-backwards duration-500 slide-in-from-top-10 fade-in", odd && i === 0 && "lg:col-span-2")}>
                    <Pick product={product} reason={reason} wide={odd && i === 0} tag={i ? undefined : answer.source === "ai" ? "Best match" : "Closest"} />
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-7 sm:mt-14">
                {best.length > 1 && (
                  <Button asChild size="lg">
                    <Link href={compareHref(best)} onClick={() => fill(best)}>
                      <Scale /> Compare the {best.length === picks.length ? (best.length === 2 ? "two" : "three") : "first three"}
                    </Link>
                  </Button>
                )}
                {answer.source === "search" && (
                  <Button size="lg" variant="outline" disabled={waiting} onClick={again}>
                    <RotateCw /> Ask Tube again
                  </Button>
                )}
                {answer.source === "ai" && asked && (
                  <div className="grid justify-items-center gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
                    <p className="font-semibold">Not quite it? Try</p>
                    <ul className="flex flex-wrap justify-center gap-2">
                      {extras.map(({ label, extra }) => (
                        <li key={label}>
                          <button
                            type="button"
                            disabled={waiting}
                            aria-pressed={asked.extra === extra}
                            onClick={() => send(asked.request, asked.extra === extra ? undefined : extra)}
                            className="day min-h-11 rounded-full border-[2.5px] border-outline bg-[#fffaf0] px-4 font-bold transition-colors hover:bg-[#ffefc4] aria-pressed:bg-[#ffc85c]"
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          ) : answer.source === "search" ? (
            <EmptyState title="Tube is too busy right now" text="We tried a normal search with your words, and it found nothing. Ask again in a minute, or use a few simple English words.">
              <Button disabled={waiting} onClick={again}>
                <RotateCw /> Ask again
              </Button>
              <Button asChild variant="outline">
                <Link href="/explore">Explore products</Link>
              </Button>
            </EmptyState>
          ) : (
            <EmptyState title="Nothing on the shelves fits that yet" text="Try describing it another way, or look through everything we have.">
              <Button asChild variant="outline">
                <Link href="/explore">Explore products</Link>
              </Button>
            </EmptyState>
          )}
        </div>
      )}
    </div>
  );
}
