"use client";

import { Glow } from "@/components/art/people";
import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { formatMonth, plural } from "@/lib/format";
import { ChartCard, MoneyChart } from "../charts";
import { Async, Money, PageHeader, Panel, StatStrip } from "../parts";
import { useStats } from "../use-stats";

export function SellerOverview() {
  const stats = useStats("seller");
  return (
    <>
      <PageHeader
        title="Your store"
        art={<Glow />}
        text="Everything here comes from paid orders of your own products."
        action={
          <Button asChild>
            <Link href="/dashboard/seller/products/add">Add product</Link>
          </Button>
        }
      />
      <Async query={stats}>
        {(data) => (
          <div className="grid gap-6">
            <StatStrip
              stats={[
                { label: "Sales", value: data.sales },
                { label: "Estimated earnings", value: <Money amount={data.net} />, note: "After 10% commission" },
                { label: "Average rating", value: data.rating.count ? data.rating.average.toFixed(1) : "None yet", note: `From ${plural(data.rating.count, "review")}` },
              ]}
            />
            <StatStrip
              className="[&_dd]:text-2xl sm:[&_dd]:text-2xl"
              stats={[
                { label: "Products", value: data.products.total },
                { label: "Approved", value: data.products.approved },
                { label: "Pending", value: data.products.pending },
                { label: "Rejected", value: data.products.rejected },
              ]}
            />
            <div className="grid gap-6 xl:grid-cols-2">
              <MoneyChart title="Monthly earnings" name="Earnings" kind="line" data={data.monthly.map(({ month, earnings }) => ({ month, amount: earnings }))} />
              <ChartCard title="Monthly sales" name="Sales" data={data.monthly.map(({ month, sales }) => ({ label: formatMonth(month), value: sales }))} />
            </div>
            <Panel title="Best sellers" action={<Link href="/dashboard/seller/sales" className="font-semibold underline underline-offset-4">All sales</Link>}>
              {data.bestSellers.length ? (
                <ol>
                  {data.bestSellers.map((product, index) => (
                    <li key={product.id} className="flex items-center gap-4 border-t border-line py-3.5 first:border-0 first:pt-0">
                      <span className="w-6 font-display text-xl font-extrabold" aria-hidden>
                        {index + 1}
                      </span>
                      <Image src={product.thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-16 rounded-sm object-cover" />
                      <p className="min-w-0 flex-1 truncate font-semibold">{product.name}</p>
                      <span className="whitespace-nowrap text-dim">{product.sales} sold</span>
                      <Money amount={product.net} className="hidden w-28 text-right font-semibold sm:block" />
                    </li>
                  ))}
                </ol>
              ) : (
                <EmptyState title="No sales yet" text="Your best sellers will be listed here after the first paid order." />
              )}
            </Panel>
          </div>
        )}
      </Async>
    </>
  );
}
