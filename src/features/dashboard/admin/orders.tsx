"use client";

import Link from "next/link";
import { formatMoney } from "@/components/shared/price";
import { Stars } from "@/components/shared/rating";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatDateTime } from "@/lib/format";
import type { Order, Payment, Review } from "@/lib/types";
import { Ask, useAction } from "../actions";
import { orderStatuses, productNames } from "../buyer/purchases";
import { DataTable } from "../data-table";
import { ExportButton } from "../export-button";
import { gatewayNames } from "../order-details";
import { PageHeader } from "../parts";
import { ratingFilter } from "../seller/reviews";

const Buyer = ({ buyer }: { buyer: { name: string; email: string } }) => (
  <div className="min-w-0">
    <p className="font-semibold">{buyer.name}</p>
    <p className="max-w-44 truncate text-sm text-dim" title={buyer.email}>
      {buyer.email}
    </p>
  </div>
);

export function AdminOrders() {
  return (
    <>
      <PageHeader title="Orders" text="Only the payment company's confirmation can mark an order as paid. Nobody can do it by hand." />
      <DataTable<Order>
        path="/admin/orders"
        rowKey={(order) => order.id}
        search="Search by order ID or buyer email"
        filters={[orderStatuses]}
        empty={{ title: "No orders yet", text: "Orders appear here as soon as someone checks out." }}
        tools={
          <ExportButton<Order>
            path="/admin/orders"
            file="martique-orders"
            columns={{
              "Order ID": (order) => order.orderNo,
              Date: (order) => order.createdAt.slice(0, 10),
              Buyer: (order) => order.buyer.name,
              Email: (order) => order.buyer.email,
              Products: (order) => order.items.map(({ name }) => name).join("; "),
              Total: (order) => order.total / 100,
              Currency: (order) => order.currency,
              Payment: (order) => order.paymentStatus,
              Order: (order) => order.orderStatus,
            }}
          />
        }
        columns={[
          { head: "Order ID", cell: (order) => <span className="font-semibold whitespace-nowrap">{order.orderNo}</span> },
          { head: "Buyer", cell: (order) => <Buyer buyer={order.buyer} /> },
          { head: "Products", cell: productNames },
          { head: "Total", cell: (order) => <span className="font-semibold tabular-nums">{formatMoney(order.total, order.currency)}</span> },
          { head: "Status", cell: (order) => <StatusBadge status={order.orderStatus} /> },
          { head: "Date", cell: (order) => <span className="whitespace-nowrap">{formatDate(order.createdAt)}</span> },
          {
            head: "Details",
            wide: true,
            cell: (order) => (
              <Button asChild size="sm" variant="outline">
                <Link href={`/dashboard/admin/orders/${order.id}`}>View details</Link>
              </Button>
            ),
          },
        ]}
      />
    </>
  );
}

function CheckAgain({ payment }: { payment: Payment }) {
  const check = useAction("Asked the payment company again");
  if (payment.status === "paid") return null;
  return (
    <Button size="sm" variant="outline" disabled={check.isPending} onClick={() => check.mutate({ path: `/admin/payments/${payment.transactionId}/check`, method: "POST" })}>
      Check again
    </Button>
  );
}

export function AdminPayments() {
  return (
    <>
      <PageHeader title="Payments" text="Results as the payment company reported them. Card details are never stored." />
      <DataTable<Payment>
        path="/admin/payments"
        rowKey={(payment) => payment.transactionId}
        search="Search by transaction ID"
        filters={[
          {
            name: "status",
            label: "Payment status",
            all: "Any status",
            options: [
              { value: "paid", label: "Paid" },
              { value: "initiated", label: "Waiting" },
              { value: "failed", label: "Failed" },
              { value: "cancelled", label: "Cancelled" },
            ],
          },
        ]}
        empty={{ title: "No payments yet", text: "Every payment attempt will be listed here." }}
        columns={[
          { head: "Transaction ID", cell: (payment) => <span className="font-semibold break-all">{payment.transactionId}</span> },
          { head: "Order ID", cell: (payment) => <span className="whitespace-nowrap">{payment.orderNo}</span> },
          { head: "Buyer", cell: (payment) => <Buyer buyer={payment.buyer} /> },
          { head: "Gateway", cell: (payment) => gatewayNames[payment.gateway] },
          { head: "Amount", cell: (payment) => <span className="font-semibold tabular-nums">{formatMoney(payment.amount, payment.currency)}</span> },
          { head: "Status", cell: (payment) => <StatusBadge status={payment.status} /> },
          {
            head: "Validation",
            cell: ({ validation, validatedAt }) => (
              <div className="text-sm max-md:text-right">
                <p className="whitespace-nowrap">{formatDateTime(validatedAt)}</p>
                {validation && (
                  <p className="text-dim">
                    {[validation.result, validation.method, validation.risk && `risk ${validation.risk}`].filter(Boolean).join(", ")}
                    {validation.reference && <span className="block max-w-44 truncate" title={validation.reference}>{validation.reference}</span>}
                  </p>
                )}
              </div>
            ),
          },
          { head: "Actions", wide: true, cell: (payment) => <CheckAgain payment={payment} /> },
        ]}
      />
    </>
  );
}

export function AdminReviews() {
  return (
    <>
      <PageHeader title="Reviews" text="Remove a review only when it breaks the rules. The buyer will see your reason." />
      <DataTable<Review>
        path="/admin/reviews"
        rowKey={(review) => review.id}
        search="Search by product, buyer or text"
        filters={[ratingFilter]}
        empty={{ title: "No reviews yet", text: "Reviews from verified buyers will be listed here." }}
        columns={[
          { head: "Reviewer", cell: (review) => <span className="font-semibold">{review.buyer.name}</span> },
          {
            head: "Product",
            cell: (review) => (
              <Link href={`/products/${review.product.slug}`} className="underline-offset-4 hover:underline">
                {review.product.name}
              </Link>
            ),
          },
          { head: "Rating", cell: (review) => <Stars value={review.rating} /> },
          {
            head: "Comment",
            wide: true,
            cell: (review) => (
              <div className="max-w-md">
                <p>{review.comment}</p>
                {review.removed && <p className="mt-1.5 text-sm text-danger">Removed: {review.moderationReason}</p>}
              </div>
            ),
          },
          { head: "Date", cell: (review) => <span className="whitespace-nowrap">{formatDate(review.createdAt)}</span> },
          {
            head: "Actions",
            wide: true,
            cell: (review) =>
              !review.removed && (
                <Ask
                  trigger={
                    <Button size="sm" variant="ghost" className="text-danger">
                      Remove
                    </Button>
                  }
                  title="Remove this review?"
                  text={`It disappears from ${review.product.name} and no longer counts in the rating.`}
                  reason="Reason"
                  confirm="Remove review"
                  done="Review removed"
                  danger
                  request={(reason) => ({ path: `/admin/reviews/${review.id}`, method: "DELETE", body: { reason } })}
                />
              ),
          },
        ]}
      />
    </>
  );
}
