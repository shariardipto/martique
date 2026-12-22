"use client";

import { useQuery } from "@tanstack/react-query";
import { formatMoney } from "@/components/shared/price";
import { api } from "@/lib/api";
import { useRegion } from "@/lib/region";

export interface Quote {
  gateway: "stripe" | "sslcommerz";
  currency: "USD" | "BDT";
  subtotal: number;
  discount: number;
  total: number;
  coupon: { code: string; percent: number } | null;
  items: { id: string; name: string; slug: string; thumbnail: string; sellerName: string; list: number; final: number }[];
}

/** The API works out every price. The browser only shows them. */
export function useQuote({ productId, coupon, enabled = true }: { productId?: string; coupon?: string; enabled?: boolean }) {
  const region = useRegion();
  return useQuery({
    queryKey: ["quote", productId ?? "cart", coupon ?? "", region],
    enabled,
    retry: false,
    staleTime: 0,
    queryFn: ({ signal }) =>
      api<{ data: Quote }>("/checkout/quote", {
        method: "POST",
        signal,
        body: { ...(productId && { productId }), ...(coupon && { coupon }) },
      }).then(({ data }) => data),
  });
}

export function Totals({ quote }: { quote: Quote }) {
  const money = (amount: number) => formatMoney(amount, quote.currency);
  return (
    <dl className="grid gap-2.5 tabular-nums">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd>{money(quote.subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Discount{quote.coupon && ` (${quote.coupon.code})`}</dt>
        <dd>{quote.discount ? `−${money(quote.discount)}` : money(0)}</dd>
      </div>
      <div className="mt-2 flex items-baseline justify-between border-t-2 border-ink pt-4 font-display text-2xl font-extrabold">
        <dt>Total</dt>
        <dd>{money(quote.total)}</dd>
      </div>
    </dl>
  );
}
