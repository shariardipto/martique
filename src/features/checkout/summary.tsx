"use client";

import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { formatMoney } from "@/components/shared/price";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import { useRegion } from "@/lib/region";
import { cn } from "@/lib/utils";

export interface Quote {
  gateway: "stripe" | "sslcommerz";
  currency: "USD" | "BDT";
  subtotal: number;
  discount: number;
  total: number;
  coupon: { code: string; percent: number } | null;
  items: { id: string; name: string; slug: string; thumbnail: string; sellerName: string; list: number; final: number; hue?: number }[];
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

const Line = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex items-baseline gap-2">
    <dt className="min-w-0 truncate">{name}</dt>
    <span aria-hidden className="min-w-4 flex-1 border-b-[2.5px] border-dotted border-char/35" />
    <dd className="font-semibold tabular-nums">{children}</dd>
  </div>
);

/** What the till prints: everything that leads to the total. The total itself is on the screen of the till. `list`: with the first products by name. */
export function Receipt({ quote, error, list }: { quote?: Quote; error?: Error | null; list?: boolean }) {
  const money = (amount: number) => formatMoney(amount, quote!.currency);
  return (
    <>
      <h2 className="font-groovy text-[1.7rem] leading-tight tracking-normal">Summary</h2>
      {quote ? (
        <dl className="mt-3 grid gap-2 text-[1.05rem]">
          {list &&
            quote.items.slice(0, 4).map((item) => (
              <Line key={item.id} name={item.name}>
                {money(item.list)}
              </Line>
            ))}
          {list && quote.items.length > 4 && <Line name={`${quote.items.length - 4} more`}>{money(quote.items.slice(4).reduce((sum, item) => sum + item.list, 0))}</Line>}
          {list && <div aria-hidden className="my-1 border-t-[2.5px] border-char" />}
          <Line name={list ? "Subtotal" : `Subtotal (${quote.items.length})`}>{money(quote.subtotal)}</Line>
          <Line name={quote.coupon ? `Discount (${quote.coupon.code})` : "Discount"}>{quote.discount ? `−${money(quote.discount)}` : money(0)}</Line>
        </dl>
      ) : error ? (
        <p role="alert" className="mt-3 font-medium text-danger">
          {messageOf(error)}
        </p>
      ) : (
        <div role="status" aria-label="Adding it up" className="mt-3 grid gap-3 py-1">
          <span className="h-4 animate-pulse rounded-full bg-char/12" />
          <span className="h-4 animate-pulse rounded-full bg-char/12" />
        </div>
      )}
    </>
  );
}

/** The final amount, on the screen of the till. */
export const Amount = ({ total, busy }: { total?: string; busy?: boolean }) => (
  <p className="relative ml-auto text-right leading-none" aria-live="polite">
    <span className="block text-[0.95rem] font-semibold">Total</span>
    {/* A new amount jumps up. */}
    <span key={total} className={cn("mt-1 block text-[2.1rem] font-extrabold tabular-nums transition-opacity max-[24rem]:text-[1.75rem] motion-safe:animate-[hop_420ms_ease-out]", busy && "opacity-55")}>
      {total ?? "…"}
    </span>
  </p>
);
