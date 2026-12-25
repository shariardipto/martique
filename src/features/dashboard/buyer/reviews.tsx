"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { StarTalks } from "@/components/art/office";
import { Stars } from "@/components/shared/rating";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { ReviewDialog } from "@/features/reviews/review-dialog";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/types";
import { Ask } from "../actions";
import { DataTable, RowActions } from "../data-table";
import { PageHeader, Panel } from "../parts";

interface Eligible {
  id: string;
  name: string;
  thumbnail: string;
}

function WaitingForReview() {
  const { user } = useUser();
  const [all, setAll] = useState(false);
  const { data = [] } = useQuery({
    queryKey: ["reviews", "eligible", user?.id],
    enabled: Boolean(user),
    queryFn: ({ signal }) => api<{ data: Eligible[] }>("/reviews/eligible", { signal }).then(({ data }) => data),
  });
  if (!data.length) return null;
  return (
    <Panel
      title="Waiting for your review"
      className="mb-7"
      action={
        data.length > 6 && (
          <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="-my-1 py-1 font-semibold whitespace-nowrap brush">
            {all ? "Show fewer" : `Show all ${data.length}`}
          </button>
        )
      }
    >
      <ul className="grid gap-4 sm:grid-cols-2 min-[1400px]:grid-cols-3">
        {(all ? data : data.slice(0, 6)).map((product) => (
          <li key={product.id} className="flex items-center gap-3 rounded-lg border-[2.5px] border-outline bg-[#fffaf0] p-3">
            <Image src={product.thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-18 shrink-0 rounded-md border-[2.5px] border-outline object-cover" />
            <p className="line-clamp-3 min-w-0 flex-1 leading-snug font-semibold">{product.name}</p>
            <ReviewDialog product={product}>
              <Button size="sm" variant="outline">
                Review
              </Button>
            </ReviewDialog>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function MyReviews() {
  return (
    <>
      <PageHeader art={<StarTalks />} title="My reviews" text="You can review every product you've bought, once each, and change your mind later." />
      <WaitingForReview />
      <DataTable<Review>
        path="/reviews/mine"
        rowKey={(review) => review.id}
        empty={{ title: "No reviews yet", text: "After you buy something, tell others how it worked out." }}
        columns={[
          {
            head: "Product",
            card: "title",
            cell: (review) => (
              <Link href={`/products/${review.product.slug}`} className="font-semibold brush-hover">
                {review.product.name}
              </Link>
            ),
          },
          { head: "Rating", card: "mark", cell: (review) => <Stars value={review.rating} /> },
          {
            head: "Comment",
            card: "text",
            cell: (review) => (
              <div className="max-w-md">
                <p>{review.comment}</p>
                {review.removed && (
                  <p className="mt-2 text-sm text-danger">
                    <StatusBadge status="removed" className="mr-2" />
                    {review.moderationReason}
                  </p>
                )}
              </div>
            ),
          },
          { head: "Date", card: "when", cell: (review) => <span className="whitespace-nowrap">{formatDate(review.updatedAt)}</span> },
          {
            head: "Actions",
            card: "actions",
            cell: (review) =>
              review.removed ? null : (
                <RowActions>
                  <ReviewDialog product={review.product} review={review}>
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                  </ReviewDialog>
                  <Ask
                    trigger={
                      <Button size="sm" variant="away">
                        Delete
                      </Button>
                    }
                    title="Delete this review?"
                    text={`Your review of ${review.product.name} will be gone for good. You can write a new one later.`}
                    confirm="Delete review"
                    done="Review deleted"
                    danger
                    request={() => ({ path: `/reviews/${review.id}`, method: "DELETE" })}
                  />
                </RowActions>
              ),
          },
        ]}
      />
    </>
  );
}
