"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Printer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { formatMoney } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import type { Order } from "@/lib/types";
import { DownloadButton } from "./download-button";
import { Async, Money, PageHeader, Panel } from "./parts";

export const gatewayNames = { stripe: "Stripe", sslcommerz: "SSLCommerz" };

/** The buyer's receipt and the admin's order page. Printing leaves only the receipt. */
export function OrderDetails({ id, view }: { id: string; view: "buyer" | "admin" }) {
  const path = view === "buyer" ? `/orders/${id}` : `/admin/orders/${id}`;
  const back = view === "buyer" ? "/dashboard/buyer/purchases" : "/dashboard/admin/orders";
  const order = useQuery({
    queryKey: ["detail", path],
    queryFn: ({ signal }) => api<{ data: Order }>(path, { signal }).then(({ data }) => data),
  });
  return (
    <>
      <Link href={back} className="mb-5 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline print:hidden">
        <ArrowLeft className="size-4" aria-hidden /> {view === "buyer" ? "My purchases" : "Orders"}
      </Link>
      <Async query={order}>
        {(data) => {
          const paid = data.paymentStatus === "paid";
          const { payment } = data;
          const facts = [
            ["Buyer", `${data.buyer.name}, ${data.buyer.email}`],
            ["Ordered", formatDateTime(data.createdAt)],
            ["Paid", formatDateTime(data.paidAt)],
            ...(payment
              ? [
                  ["Payment company", gatewayNames[payment.gateway]],
                  ["Transaction ID", payment.transactionId],
                  ["Checked", formatDateTime(payment.validatedAt)],
                  ...(payment.validation ? [["Result", payment.validation.result]] : []),
                  ...(payment.validation?.method ? [["Method", payment.validation.method]] : []),
                  ...(view === "admin" && payment.validation?.reference ? [["Gateway reference", payment.validation.reference]] : []),
                  ...(view === "admin" && payment.validation?.risk ? [["Risk level", payment.validation.risk]] : []),
                ]
              : []),
          ];
          return (
            <div className="print:text-black">
              <div className="mb-8 hidden print:block">
                <Logo />
              </div>
              <PageHeader
                title={`Order ${data.orderNo}`}
                text={
                  <span className="mt-1 flex flex-wrap gap-2">
                    <StatusBadge status={data.paymentStatus} />
                    <StatusBadge status={data.orderStatus} />
                  </span>
                }
                action={
                  paid && (
                    <Button variant="outline" className="print:hidden" onClick={() => window.print()}>
                      <Printer /> Print receipt
                    </Button>
                  )
                }
              />
              <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr] print:block">
                <Panel title="Products">
                  <ul>
                    {data.items.map((item) => (
                      <li key={item.productId} className="flex flex-wrap items-center gap-4 border-t border-line py-4 first:border-0 first:pt-0">
                        <Image src={item.thumbnail} alt="" width={120} height={90} className="aspect-[4/3] w-20 rounded-sm object-cover print:hidden" />
                        <div className="min-w-40 flex-1">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-dim">by {item.sellerName}</p>
                        </div>
                        <Money amount={item.amount} />
                        {view === "buyer" && paid && (
                          <span className="print:hidden">
                            <DownloadButton orderId={data.id} productId={item.productId} name={item.name} />
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-2 ml-auto grid max-w-xs gap-2 border-t-2 border-ink pt-4 tabular-nums">
                    {[
                      ["Subtotal", formatMoney(data.subtotal, data.currency)],
                      [data.couponCode ? `Discount (${data.couponCode})` : "Discount", data.discount ? `−${formatMoney(data.discount, data.currency)}` : formatMoney(0, data.currency)],
                    ].map(([name, value]) => (
                      <div key={name} className="flex justify-between">
                        <dt>{name}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                    <div className="flex justify-between font-display text-xl font-extrabold">
                      <dt>Total</dt>
                      <dd>{formatMoney(data.total, data.currency)}</dd>
                    </div>
                  </dl>
                  {paid && (
                    <p className="mt-6 rounded-md bg-soft px-4 py-3 text-[0.95rem] print:bg-transparent print:px-0">
                      <strong>Licence:</strong> {data.buyer.name} may use these products in their own and their clients&apos; projects. The files may
                      not be resold or shared on their own.
                    </p>
                  )}
                </Panel>
                <Panel title="Payment" className="print:mt-6">
                  <dl>
                    {facts.map(([name, value]) => (
                      <div key={name} className="flex justify-between gap-6 border-t border-line py-2.5 first:border-0 first:pt-0">
                        <dt className="shrink-0 text-dim">{name}</dt>
                        <dd className="text-right font-medium break-all">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </Panel>
              </div>
            </div>
          );
        }}
      </Async>
    </>
  );
}
