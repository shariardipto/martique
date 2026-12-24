"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { InkPot } from "@/components/art/street";
import { UserAvatar } from "@/components/layout/user-menu";
import { Stars } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDate, plural } from "@/lib/format";
import type { Page, Review } from "@/lib/types";
import { cn } from "@/lib/utils";

/** One page of what buyers wrote, and how many of them gave one star, two stars and so on. */
export type GuestPage = Page<Review> & { stars: number[] };
export const NOTES = 3;

const paper = "relative [perspective:80rem] bg-[#fffaf0] px-5 py-6 sm:px-9 sm:py-9";

/** What buyers wrote about the products of one shop, in a book on the counter. */
export function GuestBook({ slug, first, rating }: { slug: string; first: GuestPage; rating: number }) {
  const notes = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const [turn, setTurn] = useState<{ count: number; back: boolean }>({ count: 0, back: false });
  const { data, isPlaceholderData, isError, refetch } = useQuery({
    queryKey: ["reviews", "shop", slug, page],
    queryFn: ({ signal }) => api<GuestPage>(`/sellers/${slug}/reviews?limit=${NOTES}&page=${page}`, { signal, guest: true }),
    initialData: page === 1 ? first : undefined,
    placeholderData: keepPreviousData,
  });
  const { stars, meta } = first;
  const most = Math.max(...stars);
  const go = (to: number) => {
    setTurn({ count: turn.count + 1, back: to < page });
    setPage(to);
    // On phones the arrows are far below the first note.
    if (notes.current!.getBoundingClientRect().top < 72) notes.current!.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative mx-auto max-w-[66rem] rounded-[1.4rem] border-[3px] border-outline bg-[oklch(0.42_0.13_var(--h))] p-2.5 shadow-[-7px_8px_0_var(--outline)] sm:rounded-[1.8rem] sm:p-4">
      <span aria-hidden className="absolute top-full right-12 h-12 w-8 border-[3px] border-t-0 border-outline bg-pop [clip-path:polygon(0_0,100%_0,100%_100%,50%_72%,0_100%)] sm:right-20 sm:h-16 sm:w-10" />
      <div className="relative grid lg:grid-cols-[1fr_1.35fr]">
        <div className={cn(paper, "flex flex-col rounded-t-[0.8rem] border-[3px] border-b-0 border-outline max-sm:pb-4 sm:rounded-t-[1rem] lg:rounded-r-none lg:rounded-bl-[1rem] lg:border-r-0 lg:border-b-[3px]")}>
          <h2 className="font-groovy text-[2.2rem] leading-none font-normal tracking-normal sm:text-[3rem]">Guest book</h2>
          <p className="mt-2.5 sm:text-lg">Written by people who bought here.</p>
          <div className="mt-4 flex items-center gap-5 sm:mt-7 lg:block">
            <p className="flex shrink-0 items-center gap-1.5 font-groovy text-[3.4rem] leading-none sm:text-[4.6rem]">
              {rating.toFixed(1)}
              <Star aria-hidden className="size-[0.62em] fill-[#ffc85c]" strokeWidth={1.6} />
              <span className="sr-only">of 5 stars</span>
            </p>
            <ul className="grid min-w-0 flex-1 gap-1 sm:max-w-md lg:mt-6 lg:gap-1.5">
              {[5, 4, 3, 2, 1].map((n) => (
                <li key={n} className="flex items-center gap-2.5 text-sm font-semibold tabular-nums sm:text-base">
                  <span className="w-3 text-right">
                    {n}
                    <span className="sr-only"> stars: </span>
                  </span>
                  <span aria-hidden className="h-3 flex-1 overflow-hidden rounded-full border-2 border-outline bg-[#f1e4cc] sm:h-3.5">
                    <span className="block h-full bg-[#ffc85c]" style={{ width: `${(stars[n - 1]! / most) * 100}%` }} />
                  </span>
                  <span className="w-6">{stars[n - 1]}</span>
                </li>
              ))}
            </ul>
          </div>
          <InkPot className="mt-auto ml-auto hidden w-44 pt-6 lg:block" />
        </div>
        {/* The fold of the book */}
        <div ref={notes} className={cn(paper, "flex scroll-mt-22 flex-col rounded-b-[0.8rem] border-[3px] border-outline max-lg:border-t-0 sm:rounded-b-[1rem] lg:rounded-l-none lg:rounded-tr-[1rem] lg:border-l-[2.5px]")}>
          <span aria-hidden className="absolute inset-x-0 top-0 border-t-[2.5px] border-dashed border-outline lg:hidden" />
          <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-16 hidden w-32 bg-linear-to-r from-transparent via-char/12 to-transparent lg:block" />
          {isError ? (
            <div className="my-auto text-center">
              <p className="text-lg font-semibold">This page didn&apos;t open.</p>
              <Button variant="outline" className="mt-4" onClick={() => refetch()}>
                Try again
              </Button>
            </div>
          ) : (
            <ul aria-live="polite" aria-busy={isPlaceholderData} className={cn("grid gap-6 transition-opacity", isPlaceholderData && "opacity-40")}>
              {data?.data.map((review) => (
                <li key={review.id} className="border-b-[2.5px] border-dotted border-char/30 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <UserAvatar name={review.buyer.name} image={review.buyer.image} className="size-11 border-[2.5px] border-outline" />
                    <p className="min-w-0 flex-1 leading-tight font-semibold wrap-anywhere">
                      {review.buyer.name}
                      <span className="block text-sm font-normal text-dim">{formatDate(review.createdAt)}</span>
                    </p>
                    <Stars value={review.rating} className="shrink-0 self-start pt-1 [&_svg]:size-4 [&_svg.fill-brand]:fill-[#ffc85c] [&_svg.fill-brand]:text-char" />
                  </div>
                  <p className="mt-2.5 text-[1.05rem] leading-relaxed wrap-anywhere">{review.comment}</p>
                  <p className="mt-1.5 text-sm">
                    Bought{" "}
                    <Link href={`/products/${review.product.slug}`} className="font-semibold underline underline-offset-4">
                      {review.product.name}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          )}
          {meta.totalPages > 1 && (
            <nav aria-label="Pages of the guest book" className="mt-auto flex items-center justify-between gap-3 pt-7">
              <Button variant="outline" size="icon" aria-label="Turn a page back" disabled={page === 1} onClick={() => go(page - 1)}>
                <ArrowLeft />
              </Button>
              <p className="text-center font-medium tabular-nums">
                Page {page} of {meta.totalPages}
                <span className="sr-only">, {plural(meta.total, "review")}</span>
              </p>
              <Button variant="outline" size="icon" aria-label="Turn the page" disabled={page === meta.totalPages} onClick={() => go(page + 1)}>
                <ArrowRight />
              </Button>
            </nav>
          )}
          {turn.count > 0 && (
            <span
              key={turn.count}
              aria-hidden
              className={cn(
                "pointer-events-none absolute -inset-[3px] hidden origin-left rounded-r-[1rem] border-[3px] border-outline bg-[#fffaf0] fill-mode-both motion-safe:lg:block",
                turn.back ? "animate-[leaf_650ms_ease-in-out_reverse]" : "animate-[leaf_650ms_ease-in-out]",
              )}
            />
          )}
        </div>
      </div>
    </div>
  );
}
