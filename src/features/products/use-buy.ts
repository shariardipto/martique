"use client";

import { flyToCart } from "@/lib/fly-to-cart";
import type { Product } from "@/lib/types";
import { useSaved, useShop } from "./use-shop";

/** What this visitor can do with a product. */
export function useBuy(product: Pick<Product, "id">) {
  const { cart, owned, canShop, loading, user } = useShop();
  const { toggle, busy } = useSaved("cart");
  const checkout = `/checkout?product=${product.id}`;
  return {
    /** Until we know who this is, the page is ready for a guest or a buyer. Checkout asks for a login when it needs one. */
    waiting: loading,
    state: !canShop ? ("admin" as const) : owned.includes(product.id) ? ("owned" as const) : ("open" as const),
    checkout: user || loading ? checkout : `/login?next=${encodeURIComponent(checkout)}`,
    inCart: cart.includes(product.id),
    busy,
    add: () => {
      if (user) flyToCart();
      toggle(product.id, true);
    },
  };
}
