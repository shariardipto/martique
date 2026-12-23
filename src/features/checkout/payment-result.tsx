"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Fold, FoldSearching } from "@/components/art/people";
import { Delivery, PayMachine } from "@/components/art/scenery";
import { NoticePage } from "@/components/shared/notice-page";
import { formatMoney } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { DownloadButton } from "@/features/dashboard/download-button";
import { api } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import { messageOf } from "@/lib/forms";
import type { Order } from "@/lib/types";
import { Steps } from "./steps";

/** What the page address says is only a hint. The order from the API decides what's shown. */
export function PaymentResult({ transactionId, expected }: { transactionId?: string; expected: "success" | "failed" | "cancelled" }) {
  const queries = useQueryClient();
  const { data: order, error, isPending } = useQuery({
    queryKey: ["order", "payment", transactionId],
    enabled: Boolean(transactionId),
    queryFn: () => api<{ data: Order }>(`/orders/by-payment/${encodeURIComponent(transactionId!)}`).then(({ data }) => data),
    // The payment company's own message can arrive a few seconds after the buyer.
    refetchInterval: ({ state }) => (state.data?.paymentStatus === "unpaid" && state.dataUpdateCount < 20 ? 3000 : false),
  });
  const paid = order?.paymentStatus === "paid";
  useEffect(() => {
    if (paid) for (const key of ["shop", "cart", "quote", "list", "stats"]) queries.invalidateQueries({ queryKey: [key] });
  }, [paid, queries]);

  if (transactionId && isPending) {
    return (
      <NoticePage art={<PayMachine />} title="Checking your payment" text="This only takes a moment. Please keep this page open.">
        <Loader2 className="size-8 animate-spin" aria-label="Loading" />
      </NoticePage>
    );
  }
  if (!order) {
    return (
      <NoticePage art={<FoldSearching />} title="We can't find that payment" text={error ? messageOf(error) : "Open your purchases to see all of your orders."}>
        <Button asChild>
          <Link href="/dashboard/buyer/purchases">Go to your purchases</Link>
        </Button>
      </NoticePage>
    );
  }
  if (paid) {
    return (
      <NoticePage above={<Steps at="Download" className="mb-9 flex justify-center" />} art={<Delivery rope="#f6ebd8" />} title="It's yours" text={`Payment confirmed. ${order.items.length === 1 ? "Your file is" : "Your files are"} ready to download.`}>
        <div className="w-full rounded-xl bg-surface p-5 text-left sticker sm:p-6">
          <ul>
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-center justify-between gap-4 border-b border-line py-3 first:pt-0">
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{item.name}</span>
                  <span className="text-sm text-dim">by {item.sellerName}</span>
                </span>
                <DownloadButton orderId={order.id} productId={item.productId} name={item.name} />
              </li>
            ))}
          </ul>
          <dl className="mt-4 grid gap-1.5 text-[0.95rem]">
            {[
              ["Order", order.orderNo],
              ["Transaction", order.payment?.transactionId ?? transactionId],
              ["Paid", formatDateTime(order.paidAt)],
              ["Total", formatMoney(order.total, order.currency)],
            ].map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4">
                <dt className="text-dim">{name}</dt>
                <dd className="text-right font-semibold break-all">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Button asChild>
          <Link href="/dashboard/buyer/downloads">All your downloads</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/dashboard/buyer/purchases/${order.id}`}>See the order</Link>
        </Button>
      </NoticePage>
    );
  }
  if (order.paymentStatus === "unpaid") {
    return (
      <NoticePage art={<PayMachine />} title="Waiting for the payment company" text="We haven't received the confirmation yet. This page checks every few seconds. You won't be charged twice.">
        <Button asChild variant="outline">
          <Link href="/dashboard/buyer/purchases">Go to your purchases</Link>
        </Button>
      </NoticePage>
    );
  }
  const cancelled = order.paymentStatus === "cancelled" || (expected === "cancelled" && order.paymentStatus !== "failed");
  const again = order.items.length === 1 ? `/checkout?product=${order.items[0]!.productId}` : "/cart";
  return (
    <NoticePage
      art={<Fold mouth={cancelled ? "oh" : "sad"} />}
      title={cancelled ? "Payment cancelled" : "The payment didn't go through"}
      text={cancelled ? "You stopped before paying, so nothing was charged. Your products are still here." : "Nothing was charged. Check your details or try another method."}
    >
      <Button asChild>
        <Link href={again}>Try again</Link>
      </Button>
      <Button asChild variant="outline">
        <Link href="/explore">Keep looking</Link>
      </Button>
    </NoticePage>
  );
}
