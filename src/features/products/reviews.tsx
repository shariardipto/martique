"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { UserAvatar } from "@/components/layout/user-menu";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { Stars } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ReviewDialog } from "@/features/reviews/review-dialog";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Page, ProductDetail, Review } from "@/lib/types";
import { useShop } from "./use-shop";

export function ProductReviews({ product }: { product: ProductDetail }) {
  const [page, setPage] = useState(1);
  const { owned, user } = useShop();
  const mayReview = owned.includes(product.id);
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["reviews", "product", product.id, page],
    queryFn: ({ signal }) => api<Page<Review>>(`/reviews/product/${product.id}?limit=6&page=${page}`, { signal, guest: true }),
  });
  const mine = useQuery({
    queryKey: ["reviews", "mine", "all", user?.id],
    enabled: mayReview,
    queryFn: ({ signal }) => api<Page<Review>>("/reviews/mine?limit=48", { signal }),
  });
  const own = mine.data?.data.find((review) => review.product.id === product.id);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl leading-[1.1] font-extrabold sm:text-[2.6rem]">Reviews</h2>
          <p className="mt-2 text-lg text-dim">
            {product.rating.count
              ? `${product.rating.average.toFixed(1)} out of 5, from ${product.rating.count} verified ${product.rating.count === 1 ? "buyer" : "buyers"}`
              : "Only people who bought this product can review it."}
          </p>
        </div>
        {mayReview && mine.isSuccess && !own?.removed && (
          <ReviewDialog product={product} review={own}>
            <Button variant={own ? "outline" : "default"}>{own ? "Edit your review" : "Write a review"}</Button>
          </ReviewDialog>
        )}
      </div>
      {isPending ? (
        <div className="grid gap-5 md:grid-cols-2">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      ) : isError ? (
        <EmptyState title="Reviews didn't load" text="Check your connection and try again.">
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </EmptyState>
      ) : data.data.length ? (
        <>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {data.data.map((review) => (
              <li key={review.id} className="flex gap-4 border-t border-line py-6">
                <UserAvatar name={review.buyer.name} image={review.buyer.image} />
                <div>
                  <p className="flex flex-wrap items-center gap-x-3 font-semibold">
                    {review.buyer.name}
                    <span className="text-sm font-normal text-dim">Verified buyer, {formatDate(review.createdAt)}</span>
                  </p>
                  <Stars value={review.rating} className="mt-1.5" />
                  <p className="mt-2">{review.comment}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onPage={setPage} />
          </div>
        </>
      ) : (
        <EmptyState title="No reviews yet" text="The first verified buyer to write one will show up here.">
          {!user && (
            <Button asChild variant="outline">
              <Link href={`/login?next=${encodeURIComponent(`/products/${product.slug}`)}`}>Log in to review a purchase</Link>
            </Button>
          )}
        </EmptyState>
      )}
    </div>
  );
}
