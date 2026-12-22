"use client";

import { useQuery } from "@tanstack/react-query";
import { formatDate, formatMonth } from "@/lib/format";
import { api } from "@/lib/api";
import type { Amount, Page } from "@/lib/types";
import { ChartCard, MoneyChart } from "../charts";
import { DataTable, type Column } from "../data-table";
import { ExportButton } from "../export-button";
import { Async, Money, PageHeader, StatStrip } from "../parts";
import { ProductCell } from "../product-parts";
import { useStats } from "../use-stats";

interface Sale {
  id: string;
  orderNo: string;
  paidAt: string;
  product: { name: string; slug: string; thumbnail: string };
  quantity: number;
  gross: Amount;
  commission: Amount;
  net: Amount;
}

const columns: Column<Sale>[] = [
  { head: "Order ID", cell: (sale) => <span className="font-semibold whitespace-nowrap">{sale.orderNo}</span> },
  { head: "Product", wide: true, cell: (sale) => <ProductCell product={sale.product} /> },
  { head: "Date", cell: (sale) => <span className="whitespace-nowrap">{formatDate(sale.paidAt)}</span> },
  { head: "Quantity", cell: (sale) => sale.quantity },
  { head: "Gross sale", cell: (sale) => <Money amount={sale.gross} /> },
  { head: "Commission", cell: (sale) => <Money amount={sale.commission} /> },
  { head: "Net earnings", cell: (sale) => <Money amount={sale.net} className="font-semibold" /> },
];
const empty = { title: "No sales yet", text: "Paid orders of your products will be listed here." };

const csv = (
  <ExportButton<Sale>
    path="/seller/sales"
    file="martique-sales"
    columns={{
      "Order ID": (sale) => sale.orderNo,
      Product: (sale) => sale.product.name,
      Date: (sale) => sale.paidAt.slice(0, 10),
      Quantity: (sale) => sale.quantity,
      "Gross USD": (sale) => sale.gross.USD / 100,
      "Commission USD": (sale) => sale.commission.USD / 100,
      "Net USD": (sale) => sale.net.USD / 100,
    }}
  />
);

export function Sales() {
  return (
    <>
      <PageHeader title="Sales" text="Every paid order of your products, one line per product." />
      <DataTable<Sale> path="/seller/sales" rowKey={(sale) => sale.id} search="Search by order ID or product" columns={columns} empty={empty} tools={csv} />
    </>
  );
}

export function Earnings() {
  const stats = useStats("seller");
  const totals = useQuery({
    queryKey: ["list", "earnings"],
    queryFn: ({ signal }) => api<Page<Sale> & { totals: Record<"gross" | "commission" | "net", Amount> }>("/seller/sales?limit=1", { signal }),
  });
  return (
    <>
      <PageHeader title="Earnings" text="You keep 90% of every sale. Martique's 10% covers payments, hosting and support. Payouts aren't automatic yet." />
      <Async query={totals}>
        {(data) => (
          <div className="grid gap-6">
            <StatStrip
              stats={[
                { label: "Gross sales", value: <Money amount={data.totals.gross} />, note: `${data.meta.total} products sold` },
                { label: "Platform commission", value: <Money amount={data.totals.commission} />, note: "10% of each sale" },
                { label: "Estimated net earnings", value: <Money amount={data.totals.net} />, note: "90% of each sale" },
              ]}
            />
            {stats.data && (
              <div className="grid gap-6 xl:grid-cols-2">
                <MoneyChart title="Earnings by month" name="Earnings" kind="line" data={stats.data.monthly.map(({ month, earnings }) => ({ month, amount: earnings }))} />
                <ChartCard title="Products sold by month" name="Sold" data={stats.data.monthly.map(({ month, sales }) => ({ label: formatMonth(month), value: sales }))} />
              </div>
            )}
            <section>
              <h2 className="mb-4 text-xl font-extrabold">Earnings history</h2>
              <DataTable<Sale> path="/seller/sales" rowKey={(sale) => sale.id} columns={columns.filter(({ head }) => head !== "Quantity")} empty={empty} />
            </section>
          </div>
        )}
      </Async>
    </>
  );
}
