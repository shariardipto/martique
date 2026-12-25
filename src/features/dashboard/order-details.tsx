"use client";

import { useQuery } from "@tanstack/react-query";
import { Check, Printer } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { receiptImage } from "@/components/art/patterns";
import { LogoMark } from "@/components/brand/logo";
import { formatMoney } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { ReceiptLine } from "@/components/shared/till-frame";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import type { Order } from "@/lib/types";
import { cn } from "@/lib/utils";
import { DownloadButton } from "./download-button";
import { Async, Facts, Money, PageHeader, Panel } from "./parts";

export const gatewayNames = { stripe: "Stripe", sslcommerz: "SSLCommerz" };

const stamps = {
  paid: ["Paid", "border-[#5c7f1e] text-[#5c7f1e]"],
  unpaid: ["Not paid", "border-[#a5641a] text-[#a5641a]"],
  failed: ["Failed", "border-[#c0392f] text-[#c0392f]"],
  cancelled: ["Cancelled", "border-[#6f6a66] text-[#6f6a66]"],
} as const;

const Edge = ({ className }: { className?: string }) => <div aria-hidden className={cn("h-3.5 print:hidden", className)} style={{ background: `${receiptImage} 0 -1px / 22px 16px round no-repeat` }} />;

/** The receipt itself. It is the only thing on the paper when somebody prints the page. */
function Receipt({ order }: { order: Order }) {
  const money = (amount: number) => formatMoney(amount, order.currency);
  const [word, color] = stamps[order.paymentStatus];
  return (
    <section aria-label="Receipt" className="relative mx-auto w-full max-w-md text-char">
      <Edge />
      <div className="relative border-x-[3px] border-outline bg-[#fffaf0] px-6 pt-4 pb-5 sm:px-8 print:border-0 print:bg-white print:px-0">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 font-groovy text-2xl">
            <LogoMark /> Martique
          </p>
          <span className={cn("rotate-[-8deg] rounded-xl border-4 px-3 py-0.5 font-groovy text-2xl whitespace-nowrap motion-safe:animate-[stamp_300ms_260ms_ease-in_backwards]", color)}>{word}</span>
        </div>
        <div className="mt-5 grid gap-0.5 border-t-[2.5px] border-char pt-4 text-[0.95rem]">
          <p className="text-lg font-bold">Order {order.orderNo}</p>
          <p>{formatDateTime(order.paidAt ?? order.createdAt)}</p>
          <p className="break-words">
            {order.buyer.name}, {order.buyer.email}
          </p>
        </div>
        <ul className="mt-4 grid gap-2.5 border-t-[2.5px] border-dashed border-char/50 pt-4">
          {order.items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-4">
              <span className="min-w-0">
                <span className="block leading-snug font-semibold">{item.name}</span>
                <span className="text-sm text-dim">by {item.sellerName}</span>
              </span>
              <Money amount={item.amount} className="font-semibold" />
            </li>
          ))}
        </ul>
        <dl className="mt-4 grid gap-1.5 border-t-[2.5px] border-dashed border-char/50 pt-4">
          <ReceiptLine name="Subtotal">{money(order.subtotal)}</ReceiptLine>
          <ReceiptLine name={order.couponCode ? `Discount (${order.couponCode})` : "Discount"}>{order.discount ? `−${money(order.discount)}` : money(0)}</ReceiptLine>
          <div className="mt-2 flex items-baseline justify-between border-t-[2.5px] border-char pt-3">
            <dt className="font-groovy text-2xl">Total</dt>
            <dd className="text-2xl font-extrabold tabular-nums">{money(order.total)}</dd>
          </div>
        </dl>
        {order.payment && (
          <p className="mt-3 text-sm break-words text-dim">
            {gatewayNames[order.payment.gateway]}, transaction {order.payment.transactionId}
          </p>
        )}
        {order.paymentStatus === "paid" && (
          <p className="mt-4 text-sm">
            <strong>Licence:</strong> {order.buyer.name} may use these products in their own and their clients&apos; projects. The files may not be resold or shared on their own, unless the product page names a licence that allows it.
          </p>
        )}
        <div aria-hidden className="mt-5 h-11 bg-[repeating-linear-gradient(90deg,var(--char)_0_3px,transparent_3px_5px,var(--char)_5px_6px,transparent_6px_10px,var(--char)_10px_14px,transparent_14px_17px)] print:hidden" />
      </div>
      <Edge className="-scale-y-100" />
    </section>
  );
}

/** What has happened so far, with the time. */
const Moments = ({ list }: { list: (readonly [words: string, at: string | null | undefined])[] }) => (
  <ol className="mb-6 grid grid-cols-3">
    {list.map(([words, at], index) => (
      <li key={words} className="relative text-center text-sm">
        {index > 0 && <span aria-hidden className={cn("absolute top-4 right-[calc(50%+1.125rem)] h-[3px] w-[calc(100%-2.25rem)]", at && list[index - 1]![1] ? "bg-char" : "bg-char/20")} />}
        <span className={cn("relative mx-auto mb-2 grid size-9 place-items-center rounded-full border-[2.5px]", at ? "border-outline bg-[#cbdc5d]" : "border-char/30 bg-soft")}>{at && <Check aria-hidden className="size-5" strokeWidth={3} />}</span>
        <span className="block font-semibold">{words}</span>
        <span className="block px-1 text-dim">{formatDateTime(at)}</span>
      </li>
    ))}
  </ol>
);

/** The buyer's receipt and the admin's order page. */
export function OrderDetails({ id, view }: { id: string; view: "buyer" | "admin" }) {
  const path = view === "buyer" ? `/orders/${id}` : `/admin/orders/${id}`;
  const order = useQuery({
    queryKey: ["detail", path],
    queryFn: ({ signal }) => api<{ data: Order }>(path, { signal }).then(({ data }) => data),
  });
  return (
    <Async whole query={order}>
      {(data) => {
        const paid = data.paymentStatus === "paid";
        const { payment } = data;
        const checks = payment?.validation;
        const facts: (readonly [string, ReactNode])[] = [
          ...(view === "admin" ? [["Buyer", `${data.buyer.name}, ${data.buyer.email}`] as const] : []),
          ["Order", <StatusBadge key="order" status={data.orderStatus} />],
          ["Payment", <StatusBadge key="payment" status={data.paymentStatus} />],
          ...(payment
            ? [
                ["Payment company", gatewayNames[payment.gateway]] as const,
                ["Transaction ID", <span key="id" className="break-all">{payment.transactionId}</span>] as const,
              ]
            : []),
          ...(checks ? [["Result", checks.result] as const] : []),
          ...(checks?.method ? [["Method", checks.method] as const] : []),
          ...(view === "admin" && checks?.reference ? [["Gateway reference", <span key="reference" className="break-all">{checks.reference}</span>] as const] : []),
          ...(view === "admin" && checks?.risk ? [["Risk level", checks.risk] as const] : []),
        ];
        return (
          <>
            <PageHeader
              back={view === "buyer" ? { href: "/dashboard/buyer/purchases", label: "My purchases" } : { href: "/dashboard/admin/orders", label: "Orders" }}
              title={`Order ${data.orderNo}`}
              text={`${data.items.length === 1 ? "1 product" : `${data.items.length} products`}, ${formatMoney(data.total, data.currency)}`}
              action={
                paid && (
                  <Button variant="outline" onClick={() => window.print()}>
                    <Printer /> Print receipt
                  </Button>
                )
              }
            />
            <div className="grid items-start gap-x-8 gap-y-7 xl:grid-cols-[1.25fr_1fr] print:block">
              <div className="grid gap-6 print:hidden">
                <Panel title={view === "buyer" && paid ? "Ready to download" : "Products"}>
                  <ul>
                    {data.items.map((item) => (
                      <li key={item.productId} className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t-2 border-dotted border-char/25 py-3.5 first:border-0 first:pt-0 last:pb-0">
                        <Image src={item.thumbnail} alt="" width={160} height={120} className="aspect-[4/3] w-24 rounded-md border-[2.5px] border-outline object-cover" />
                        <div className="min-w-36 flex-1">
                          <p className="leading-snug font-semibold">{item.name}</p>
                          <p className="text-sm text-dim">by {item.sellerName}</p>
                        </div>
                        {view === "buyer" && paid ? <DownloadButton orderId={data.id} productId={item.productId} name={item.name} /> : <Money amount={item.amount} className="font-bold" />}
                      </li>
                    ))}
                  </ul>
                </Panel>
                <Panel title="Payment">
                  <Moments
                    list={[
                      ["Ordered", data.createdAt],
                      ["Paid", data.paidAt],
                      ["Checked", payment?.validatedAt],
                    ]}
                  />
                  <Facts list={facts} />
                </Panel>
              </div>
              <Receipt order={data} />
            </div>
          </>
        );
      }}
    </Async>
  );
}
