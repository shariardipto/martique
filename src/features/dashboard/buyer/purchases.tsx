"use client";

import Link from "next/link";
import { BitWithReceipt } from "@/components/art/office";
import { formatMoney } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { Order } from "@/lib/types";
import { DataTable, RowActions, type Column } from "../data-table";
import { PageHeader } from "../parts";
import { Thumbnail } from "../product-parts";

export const orderStatuses = {
  name: "status",
  label: "Order status",
  all: "All",
  options: [
    { value: "completed", label: "Completed" },
    { value: "pending", label: "Pending" },
    { value: "failed", label: "Failed" },
    { value: "cancelled", label: "Cancelled" },
  ],
};

export const productNames = ({ items }: Order) => (
  <span className="line-clamp-2 max-w-xs @list:min-w-32" title={items.map(({ name }) => name).join(", ")}>
    {items.map(({ name }) => name).join(", ")}
  </span>
);

/** An order on a card: the picture of the first product, all names, and the number of the order. */
export const orderCard: Column<Order> = {
  head: "Order",
  card: "title",
  only: "card",
  cell: ({ orderNo, items }) => (
    <div className="flex min-w-0 items-center gap-3.5">
      <span className="relative shrink-0">
        <Thumbnail src={items[0]!.thumbnail} />
        {items.length > 1 && (
          <span aria-hidden className="absolute -right-2 -bottom-1.5 rounded-full border-2 border-outline bg-pop px-1.5 text-xs leading-5 font-bold text-char">
            +{items.length - 1}
          </span>
        )}
      </span>
      <div className="min-w-0">
        <p className="line-clamp-2 leading-snug font-semibold">{items.map(({ name }) => name).join(", ")}</p>
        <p className="text-sm text-dim">{orderNo}</p>
      </div>
    </div>
  ),
};

export function Purchases() {
  return (
    <>
      <PageHeader art={<BitWithReceipt />} title="My purchases" text="Every order you've placed, with its receipt and transaction details." />
      <DataTable<Order>
        path="/orders"
        rowKey={(order) => order.id}
        rowHref={(order) => `/dashboard/buyer/purchases/${order.id}`}
        search="Order ID or product"
        filters={[orderStatuses]}
        empty={{
          title: "No orders yet",
          text: "When you buy something, the receipt will be kept here.",
          action: (
            <Button asChild>
              <Link href="/explore">Explore products</Link>
            </Button>
          ),
        }}
        columns={[
          { head: "Order ID", only: "table", cell: (order) => <span className="font-semibold whitespace-nowrap">{order.orderNo}</span> },
          { head: "Date", card: "when", cell: (order) => <span className="whitespace-nowrap">{formatDate(order.createdAt)}</span> },
          { head: "Products", only: "table", cell: productNames },
          orderCard,
          { head: "Total", cell: (order) => <span className="font-semibold tabular-nums">{formatMoney(order.total, order.currency)}</span> },
          { head: "Payment", cell: (order) => <StatusBadge status={order.paymentStatus} /> },
          { head: "Status", card: "mark", cell: (order) => <StatusBadge status={order.orderStatus} /> },
          {
            head: "Details",
            card: "actions",
            cell: (order) => (
              <RowActions>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/buyer/purchases/${order.id}`}>View details</Link>
                </Button>
              </RowActions>
            ),
          },
        ]}
      />
    </>
  );
}
