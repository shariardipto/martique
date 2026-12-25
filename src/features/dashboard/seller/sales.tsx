"use client";

import { useQuery } from "@tanstack/react-query";
import { Receipt, Store, Wallet } from "lucide-react";
import { BoardOfSales, PiggyBank } from "@/components/art/office";
import { api } from "@/lib/api";
import { formatDate, formatMonth, plural } from "@/lib/format";
import type { Amount, Page } from "@/lib/types";
import { ChartCard, MoneyChart } from "../charts";
import { DataTable, type Column } from "../data-table";
import { ExportButton } from "../export-button";
import { Async, Money, PageHeader, Panel, Tags } from "../parts";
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
  { head: "Product", card: "title", cell: (sale) => <ProductCell product={sale.product} /> },
  { head: "Order ID", card: "mark", cell: (sale) => <span className="font-semibold whitespace-nowrap @max-list:text-[0.8125rem] @max-list:leading-7">{sale.orderNo}</span> },
  { head: "Date", card: "when", cell: (sale) => <span className="whitespace-nowrap">{formatDate(sale.paidAt)}</span> },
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
      <PageHeader art={<BoardOfSales />} title="Sales" text="Every paid order of your products, one line per product." />
      <DataTable<Sale> path="/seller/sales" rowKey={(sale) => sale.id} search="Order ID or product" columns={columns} empty={empty} tools={csv} />
    </>
  );
}

/** Who gets what of a sale, as one coin bar. */
const Split = () => (
  <Panel title="Out of every sale">
    <div className="flex h-14 overflow-hidden rounded-full border-[3px] border-outline font-bold text-char">
      <span className="flex w-[90%] items-center bg-pop pl-6 text-lg">You keep 90%</span>
      <span className="flex-1 border-l-[3px] border-outline bg-[repeating-linear-gradient(135deg,#fffaf0_0_7px,#e6dcc9_7px_14px)]" />
    </div>
    <p className="mt-2 text-right text-[0.95rem] text-dim">Martique&apos;s 10% covers payments, hosting and support.</p>
  </Panel>
);

export function Earnings() {
  const stats = useStats("seller");
  const totals = useQuery({
    queryKey: ["list", "earnings"],
    queryFn: ({ signal }) => api<Page<Sale> & { totals: Record<"gross" | "commission" | "net", Amount> }>("/seller/sales?limit=1", { signal }),
  });
  return (
    <>
      <PageHeader art={<PiggyBank />} title="Earnings" text="Counted from paid orders. Payouts aren't automatic yet." />
      <Async query={totals}>
        {(data) => (
          <div className="grid gap-8">
            <Tags
              tags={[
                { label: "Gross sales", value: <Money amount={data.totals.gross} />, note: plural(data.meta.total, "product") + " sold", icon: Receipt, tone: "orange" },
                { label: "Platform commission", value: <Money amount={data.totals.commission} />, note: "10% of each sale", icon: Store, tone: "pink" },
                { label: "Estimated net earnings", value: <Money amount={data.totals.net} />, note: "90% of each sale", icon: Wallet, tone: "green" },
              ]}
            />
            <Split />
            {stats.data && (
              <div className="grid gap-6 xl:grid-cols-2">
                <MoneyChart title="Earnings by month" name="Earnings" kind="line" data={stats.data.monthly.map(({ month, earnings }) => ({ month, amount: earnings }))} />
                <ChartCard title="Products sold by month" name="Sold" data={stats.data.monthly.map(({ month, sales }) => ({ label: formatMonth(month), value: sales }))} />
              </div>
            )}
            <section>
              <h2 className="mb-5 font-groovy text-3xl tracking-normal">Earnings history</h2>
              <DataTable<Sale> path="/seller/sales" rowKey={(sale) => sale.id} columns={columns.filter(({ head }) => head !== "Quantity")} empty={empty} />
            </section>
          </div>
        )}
      </Async>
    </>
  );
}
