"use client";

import { ArrowDownToLine, Check, Loader2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/lib/types";
import { CompareButton, WishlistButton } from "./card-actions";
import { useSaved, useShop } from "./use-shop";

export function BuyButtons({ product }: { product: Product }) {
  const { cart, owned, canShop, loading, user } = useShop();
  const { toggle, busy } = useSaved("cart");
  const inCart = cart.includes(product.id);
  const checkout = `/checkout?product=${product.id}`;

  if (loading) return <Skeleton className="h-13 w-full bg-ink/10" />;
  return (
    <div className="grid gap-3">
      {!canShop ? (
        <p className="rounded-md bg-soft px-4 py-3">Admin accounts manage the shop and can&apos;t buy products.</p>
      ) : owned.includes(product.id) ? (
        <>
          <Button asChild size="lg">
            <Link href="/dashboard/buyer/downloads">
              <ArrowDownToLine /> Go to your download
            </Link>
          </Button>
          <p className="flex items-center justify-center gap-2 text-success">
            <Check className="size-4" /> You own this product
          </p>
        </>
      ) : (
        <>
          <Button asChild size="lg">
            <Link href={user ? checkout : `/login?next=${encodeURIComponent(checkout)}`}>Buy now</Link>
          </Button>
          {inCart ? (
            <Button asChild size="lg" variant="outline">
              <Link href="/cart">
                <Check /> In your cart
              </Link>
            </Button>
          ) : (
            <Button size="lg" variant="outline" disabled={busy} onClick={() => toggle(product.id, true)}>
              {busy ? <Loader2 className="animate-spin" /> : <ShoppingBag />} Add to cart
            </Button>
          )}
        </>
      )}
      <div className="flex justify-center gap-2 pt-1">
        <WishlistButton product={product} className="size-11 border border-ink/20 shadow-none" />
        <CompareButton product={product} className="size-11 border border-ink/20 shadow-none" />
      </div>
    </div>
  );
}
