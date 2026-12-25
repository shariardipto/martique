"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { BitWaiting } from "@/components/art/till";
import { UserAvatar } from "@/components/layout/user-avatar";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { Stars } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ReviewDialog } from "@/features/reviews/review-dialog";
import { api } from "@/lib/api";
import { formatDate, plural } from "@/lib/format";
import type { Page, ProductDetail, Review } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useShop } from "./use-shop";

/** One review in a speech bubble, with the buyer below it. */
const Said = ({ review }: { review: Review }) => (
  <li className="mb-8 break-inside-avoid">
    <div className="relative rounded-[1.5rem] border-[3px] border-outline bg-surface p-5 sm:p-6">
      <Stars value={review.rating} />
      <p className="mt-2.5 text-lg wrap-anywhere">{review.comment}</p>
      <svg viewBox="0 0 40 26" aria-hidden className="absolute top-full left-9 h-6.5 w-10 overflow-visible" fill="var(--surface)" stroke="var(--outline)" strokeWidth={3} strokeLinejoin="round">
        <path d="M4 1.5Q10 13 2 24 24 19 33 1.5" />
        <path d="M6 1h25" strokeWidth={4.4} stroke="var(--surface)" />
      </svg>
    </div>
    <div className="mt-5 flex items-center gap-3 pl-1">
      <UserAvatar name={review.buyer.name} image={review.buyer.image} className="size-11 border-[2.5px] border-outline" />
      <p className="leading-tight">
        <span className="font-semibold">{review.buyer.name}</span>
        <span className="block text-sm text-dim">Verified buyer, {formatDate(review.createdAt)}</span>
      </p>
    </div>
  </li>
);

export function ProductReviews({ product, first }: { product: ProductDetail; first?: Page<Review> }) {
  const [page, setPage] = useState(1);
  const { owned, user } = useShop();
  const mayReview = owned.includes(product.id);
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["reviews", "product", product.id, page],
    queryFn: ({ signal }) => api<Page<Review>>(`/reviews/product/${product.id}?limit=6&page=${page}`, { signal, guest: true }),
    initialData: page === 1 ? first : undefined,
  });
  const mine = useQuery({
    queryKey: ["reviews", "mine", "all", user?.id],
    enabled: mayReview,
    queryFn: ({ signal }) => api<Page<Review>>("/reviews/mine?limit=48", { signal }),
  });
  const own = mine.data?.data.find((review) => review.product.id === product.id);
  const { average, count } = product.rating;

  return (
    <div className="grid gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="text-3xl leading-[1.1] font-extrabold sm:text-[2.6rem]">Reviews</h2>
        {count > 0 ? (
          <div className="mt-4 flex items-center gap-4">
            <p className="font-groovy text-[4.6rem] leading-none">
              {average.toFixed(1)}
              <span className="sr-only"> out of 5</span>
            </p>
            <div>
              {/* 4.6 fills the last star a little more than half. */}
              <span aria-hidden className="relative block w-fit [&_svg]:size-6 [&_svg]:shrink-0">
                <Stars value={0} />
                <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(average / 5) * 100}%` }}>
                  <Stars value={5} />
                </span>
              </span>
              <p className="mt-1">from {plural(count, "verified buyer")}</p>
            </div>
          </div>
        ) : (
          <p className="mt-3 max-w-sm text-lg">Nobody has written one yet. Only people who bought this product can.</p>
        )}
        {mayReview && mine.isSuccess && !own?.removed && (
          <ReviewDialog product={product} review={own}>
            <Button variant={own ? "outline" : "default"} className="mt-6">
              {own ? "Edit your review" : "Write a review"}
            </Button>
          </ReviewDialog>
        )}
        {!user && count === 0 && (
          <Button asChild variant="outline" className="mt-6">
            <Link href={`/login?next=${encodeURIComponent(`/products/${product.slug}`)}`}>Log in to review a purchase</Link>
          </Button>
        )}
      </div>
      {count === 0 && !data?.data.length ? (
        <BitWaiting className="mx-auto w-full max-w-[21rem] lg:max-w-[25rem]" />
      ) : isPending ? (
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton className="h-44 rounded-[1.5rem] bg-ink/10" />
          {count > 1 && <Skeleton className="h-44 rounded-[1.5rem] bg-ink/10" />}
        </div>
      ) : isError ? (
        <EmptyState title="Reviews didn't load" text="Check your connection and try again.">
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </EmptyState>
      ) : (
        <div>
          <ul className={cn("gap-x-8", data.data.length > 1 ? "md:columns-2" : "max-w-2xl")}>
            {data.data.map((review) => (
              <Said key={review.id} review={review} />
            ))}
          </ul>
          <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onPage={setPage} />
        </div>
      )}
    </div>
  );
}
