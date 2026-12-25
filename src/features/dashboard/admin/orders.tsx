"use client";

import { RefreshCw } from "lucide-react";
import Link from "next/link";
import { ClipboardTicks, StarTalks } from "@/components/art/office";
import { PayMachine } from "@/components/art/scenery";
import { formatMoney } from "@/components/shared/price";
import { Stars } from "@/components/shared/rating";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatDateTime } from "@/lib/format";
import type { Order, Payment, Review } from "@/lib/types";
import { Ask, useAction } from "../actions";
import { orderCard, orderStatuses, productNames } from "../buyer/purchases";
import { DataTable, RowActions } from "../data-table";
import { ExportButton } from "../export-button";
import { gatewayNames } from "../order-details";
import { PageHeader } from "../parts";
import { ratingFilter } from "../seller/reviews";
import { PersonCell } from "./users";

const Buyer = ({ buyer }: { buyer: { name: string; email: string } }) => (
  <div className="min-w-0">
    <p className="font-semibold">{buyer.name}</p>
    <p className="truncate text-sm text-dim @max-list:text-[0.8125rem] @list:max-w-42 @7xl:max-w-none" title={buyer.email}>
      {buyer.email}
    </p>
  </div>
);

export function AdminOrders() {
  return (
    <>
      <PageHeader art={<ClipboardTicks />} title="Orders" text="Only the payment company's confirmation can mark an order as paid. Nobody can do it by hand." />
      <DataTable<Order>
        path="/admin/orders"
        rowKey={(order) => order.id}
        rowHref={(order) => `/dashboard/admin/orders/${order.id}`}
        search="Order ID or email"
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
          {
            head: "Order ID",
            only: "table",
            cell: (order) => (
              <div>
                <p className="font-semibold whitespace-nowrap">{order.orderNo}</p>
                <p className="text-sm whitespace-nowrap text-dim">{formatDate(order.createdAt)}</p>
              </div>
            ),
          },
          { head: "Date", card: "when", only: "card", cell: (order) => formatDate(order.createdAt) },
          orderCard,
          { head: "Buyer", broad: true, cell: (order) => <Buyer buyer={order.buyer} /> },
          { head: "Products", only: "table", cell: productNames },
          { head: "Total", cell: (order) => <span className="font-semibold tabular-nums">{formatMoney(order.total, order.currency)}</span> },
          { head: "Status", card: "mark", cell: (order) => <StatusBadge status={order.orderStatus} /> },
          {
            head: "Details",
            card: "actions",
            cell: (order) => (
              <RowActions>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/admin/orders/${order.id}`}>View details</Link>
                </Button>
              </RowActions>
            ),
          },
        ]}
      />
    </>
  );
}

function CheckAgain({ payment }: { payment: Payment }) {
  const check = useAction("Asked the payment company again");
  return (
    <Button size="sm" variant="outline" disabled={check.isPending} data-hint="Ask the payment company again" onClick={() => check.mutate({ path: `/admin/payments/${payment.transactionId}/check`, method: "POST" })}>
      <RefreshCw className={check.isPending ? "animate-spin" : undefined} /> Check
    </Button>
  );
}

export function AdminPayments() {
  return (
    <>
      <PageHeader art={<PayMachine />} title="Payments" text="Results as the payment company reported them. Card details are never stored." />
      <DataTable<Payment>
        path="/admin/payments"
        rowKey={(payment) => payment.transactionId}
        search="Transaction ID"
        filters={[
          {
            name: "status",
            label: "Payment status",
            all: "All",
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
          {
            head: "Transaction ID",
            card: "title",
            cell: (payment) => (
              <div className="@list:w-34">
                <p className="font-semibold break-all">{payment.transactionId}</p>
                <p className="mt-0.5 text-sm whitespace-nowrap text-dim">Order {payment.orderNo}</p>
              </div>
            ),
          },
          { head: "Started", card: "when", only: "card", cell: (payment) => formatDate(payment.createdAt) },
          { head: "Buyer", broad: true, cell: (payment) => <Buyer buyer={payment.buyer} /> },
          {
            head: "Amount",
            cell: (payment) => (
              <>
                <p className="font-semibold tabular-nums">{formatMoney(payment.amount, payment.currency)}</p>
                <p className="text-sm text-dim @max-list:text-xs @max-list:leading-5 @max-list:wrap-anywhere">{gatewayNames[payment.gateway]}</p>
              </>
            ),
          },
          { head: "Status", card: "mark", cell: (payment) => <StatusBadge status={payment.status} /> },
          {
            head: "Validated",
            card: "text",
            cell: ({ validation, validatedAt }) => (
              <div className="text-sm">
                <p className="whitespace-nowrap">
                  <span className="text-dim @list:hidden">Validated: </span>
                  {formatDateTime(validatedAt)}
                </p>
                {validation && (
                  <p className="text-dim">
                    {[validation.result, validation.method, validation.risk && `risk ${validation.risk}`].filter(Boolean).join(", ")}
                    {validation.reference && <span className="block break-all @list:max-w-40 @list:truncate @7xl:max-w-none" title={validation.reference}>{validation.reference}</span>}
                  </p>
                )}
              </div>
            ),
          },
          {
            head: "Actions",
            card: "actions",
            cell: (payment) =>
              payment.status !== "paid" && (
                <RowActions>
                  <CheckAgain payment={payment} />
                </RowActions>
              ),
          },
        ]}
      />
    </>
  );
}

const ReviewedProduct = ({ name, slug }: Review["product"]) => (
  <Link href={`/products/${slug}`} className="brush-hover">
    {name}
  </Link>
);

export function AdminReviews() {
  return (
    <>
      <PageHeader art={<StarTalks />} title="Reviews" text="Remove a review only when it breaks the rules. The buyer will see your reason." />
      <DataTable<Review>
        path="/admin/reviews"
        rowKey={(review) => review.id}
        search="Product, buyer or text"
        filters={[ratingFilter]}
        empty={{ title: "No reviews yet", text: "Reviews from verified buyers will be listed here." }}
        columns={[
          { head: "Reviewer", card: "title", cell: (review) => <PersonCell person={review.buyer} note={<ReviewedProduct {...review.product} />} apart /> },
          { head: "Product", only: "table", cell: (review) => <ReviewedProduct {...review.product} /> },
          { head: "Rating", card: "mark", cell: (review) => <Stars value={review.rating} /> },
          {
            head: "Comment",
            card: "text",
            cell: (review) => (
              <div className="max-w-md">
                <p>{review.comment}</p>
                {review.removed && <p className="mt-1.5 text-sm text-danger">Removed: {review.moderationReason}</p>}
              </div>
            ),
          },
          { head: "Date", card: "when", cell: (review) => <span className="whitespace-nowrap">{formatDate(review.createdAt)}</span> },
          {
            head: "Actions",
            card: "actions",
            cell: (review) =>
              !review.removed && (
                <RowActions>
                  <Ask
                    trigger={
                      <Button size="sm" variant="away">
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
                </RowActions>
              ),
          },
        ]}
      />
    </>
  );
}
