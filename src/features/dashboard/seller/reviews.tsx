"use client";

import { useQuery } from "@tanstack/react-query";
import { StarTalks } from "@/components/art/office";
import { Stars } from "@/components/shared/rating";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Page, Review, StaffProduct } from "@/lib/types";
import { PersonCell } from "../admin/users";
import { DataTable } from "../data-table";
import { PageHeader } from "../parts";

export const ratingFilter = {
  name: "rating",
  label: "Rating",
  all: "All",
  options: [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} ★` })),
};

export function SellerReviews() {
  const { data } = useQuery({
    queryKey: ["list", "own-products"],
    queryFn: ({ signal }) => api<Page<StaffProduct>>("/seller/products?limit=48", { signal }),
  });
  return (
    <>
      <PageHeader art={<StarTalks />} title="Reviews" text="What buyers say about your products. Reviews can't be changed or removed by sellers." />
      <DataTable<Review>
        path="/seller/reviews"
        rowKey={(review) => review.id}
        filters={[
          { name: "product", label: "Product", list: true, all: "All products", options: (data?.data ?? []).map(({ id, name }) => ({ value: id, label: name })) },
          ratingFilter,
        ]}
        empty={{ title: "No reviews yet", text: "Buyers can review a product after they've paid for it." }}
        columns={[
          { head: "Product", only: "table", cell: (review) => <span className="font-semibold">{review.product.name}</span> },
          { head: "Buyer", card: "title", cell: (review) => <PersonCell person={review.buyer} note={review.product.name} apart /> },
          { head: "Rating", card: "mark", cell: (review) => <Stars value={review.rating} /> },
          { head: "Comment", card: "text", cell: (review) => <p className="max-w-lg">{review.comment}</p> },
          { head: "Date", card: "when", cell: (review) => <span className="whitespace-nowrap">{formatDate(review.createdAt)}</span> },
        ]}
      />
    </>
  );
}
