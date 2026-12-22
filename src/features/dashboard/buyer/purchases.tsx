"use client";

import Link from "next/link";
import { formatMoney } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { Order } from "@/lib/types";
import { DataTable } from "../data-table";
import { PageHeader } from "../parts";

export const orderStatuses = {
  name: "status",
  label: "Order status",
  all: "Any status",
  options: [
    { value: "completed", label: "Completed" },
    { value: "pending", label: "Pending" },
    { value: "failed", label: "Failed" },
    { value: "cancelled", label: "Cancelled" },
  ],
};

export const productNames = ({ items }: Order) => (
  <span className="line-clamp-2 max-w-xs" title={items.map(({ name }) => name).join(", ")}>
    {items.map(({ name }) => name).join(", ")}
  </span>
);

export function Purchases() {
  return (
    <>
      <PageHeader title="My purchases" text="Every order you've placed, with its receipt and transaction details." />
      <DataTable<Order>
        path="/orders"
        rowKey={(order) => order.id}
        search="Search by order ID or product"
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
          { head: "Order ID", cell: (order) => <span className="font-semibold whitespace-nowrap">{order.orderNo}</span> },
          { head: "Date", cell: (order) => <span className="whitespace-nowrap">{formatDate(order.createdAt)}</span> },
          { head: "Products", cell: productNames },
          { head: "Total", cell: (order) => <span className="font-semibold tabular-nums">{formatMoney(order.total, order.currency)}</span> },
          { head: "Payment", cell: (order) => <StatusBadge status={order.paymentStatus} /> },
          { head: "Order", cell: (order) => <StatusBadge status={order.orderStatus} /> },
          {
            head: "Details",
            wide: true,
            cell: (order) => (
              <Button asChild size="sm" variant="outline">
                <Link href={`/dashboard/buyer/purchases/${order.id}`}>View details</Link>
              </Button>
            ),
          },
        ]}
      />
    </>
  );
}
