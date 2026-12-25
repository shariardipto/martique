"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { HeartWaves } from "@/components/art/office";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import type { Product } from "@/lib/types";
import { Async, PageHeader } from "../parts";

export function Wishlist() {
  const { user } = useUser();
  const saved = useQuery({
    queryKey: ["wishlist", user?.id],
    enabled: Boolean(user),
    queryFn: ({ signal }) => api<{ data: Product[] }>("/wishlist", { signal }).then(({ data }) => data),
  });
  return (
    <>
      <PageHeader art={<HeartWaves />} title="Wishlist" text="Things you want to come back to. Press the heart again to remove one." />
      <Async query={saved}>
        {(products) =>
          products.length ? (
            <ProductGrid products={products} belts eager />
          ) : (
            <EmptyState className="bg-surface" title="Nothing saved yet" text="Press the heart on any product to keep it here.">
              <Button asChild>
                <Link href="/explore">Explore products</Link>
              </Button>
            </EmptyState>
          )
        }
      </Async>
    </>
  );
}
