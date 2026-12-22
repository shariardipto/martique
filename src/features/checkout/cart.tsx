"use client";

import { useQuery } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { huedStyle } from "@/features/products/product-card";
import { useSaved } from "@/features/products/use-shop";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { messageOf } from "@/lib/forms";
import type { Product } from "@/lib/types";
import { Totals, useQuote } from "./summary";

export function Cart() {
  const { user } = useUser();
  const { toggle, busy } = useSaved("cart");
  const cart = useQuery({
    queryKey: ["cart", user?.id],
    enabled: Boolean(user),
    queryFn: () => api<{ data: Product[] }>("/cart").then(({ data }) => data),
  });
  const quote = useQuote({ enabled: Boolean(cart.data?.length) });

  if (cart.isError) {
    return (
      <EmptyState title="Your cart didn't load" text={messageOf(cart.error)}>
        <Button variant="outline" onClick={() => cart.refetch()}>
          Try again
        </Button>
      </EmptyState>
    );
  }
  if (cart.isPending) {
    return (
      <div className="grid gap-4">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
    );
  }
  if (!cart.data.length) {
    return (
      <EmptyState title="Your cart is empty" text="Products you add will wait for you here, on every device you log in on.">
        <Button asChild>
          <Link href="/explore">Explore products</Link>
        </Button>
      </EmptyState>
    );
  }
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.7fr_1fr]">
      <ul>
        {cart.data.map((product) => (
          <li key={product.id} style={huedStyle(product.hue)} className="hued flex items-center gap-4 border-b border-line py-5 first:pt-0 sm:gap-6">
            <Image src={product.thumbnail} alt="" width={200} height={150} className="aspect-[4/3] w-28 rounded-md object-cover shadow-[0_4px_0_var(--stage-deep)] sm:w-40" />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold sm:text-xl">
                <Link href={`/products/${product.slug}`} className="underline-offset-4 hover:underline">
                  {product.name}
                </Link>
              </h2>
              <p className="text-dim">
                {product.category.name} by {product.seller.name}
              </p>
              <Price price={product.price} className="mt-2 block text-lg" />
            </div>
            <Button variant="ghost" size="icon" disabled={busy} aria-label={`Remove ${product.name}`} onClick={() => toggle(product.id, false)}>
              <Trash2 className="size-5" />
            </Button>
          </li>
        ))}
      </ul>
      <aside className="rounded-xl bg-soft p-6 lg:sticky lg:top-24">
        <h2 className="mb-5 text-2xl font-extrabold">Summary</h2>
        {quote.data ? <Totals quote={quote.data} /> : quote.isError ? <p className="text-danger">{messageOf(quote.error)}</p> : <Skeleton className="h-28 bg-ink/10" />}
        <Button asChild size="lg" className="mt-6 w-full">
          <Link href="/checkout">Go to checkout</Link>
        </Button>
        <p className="mt-3 text-center text-sm text-dim">You can add a coupon in the next step.</p>
      </aside>
    </div>
  );
}
