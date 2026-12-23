"use client";

import { Tube } from "@/components/art/people";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatMonth, plural } from "@/lib/format";
import { BarList, ChartCard, MoneyChart } from "../charts";
import { Async, Money, PageHeader, StatStrip } from "../parts";
import { useStats } from "../use-stats";

function Waiting({ href, count, word }: { href: string; count: number; word: string }) {
  if (!count) return null;
  return (
    <Link href={href} className="group flex flex-1 items-center justify-between gap-4 rounded-xl bg-ink px-5 py-4 text-surface">
      <span>
        <strong>{plural(count, word)}</strong> waiting for you
      </span>
      <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

export function AdminOverview() {
  const stats = useStats("admin");
  return (
    <>
      <PageHeader title="Overview" art={<Tube />} text="Counted live from the database. Revenue only includes payments the gateway confirmed." />
      <Async query={stats}>
        {(data) => (
          <div className="grid gap-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Waiting href="/dashboard/admin/products" count={data.pendingProducts} word="product" />
              <Waiting href="/dashboard/admin/sellers" count={data.pendingSellers} word="seller application" />
            </div>
            <StatStrip
              stats={[
                { label: "Verified gross revenue", value: <Money amount={data.revenue} />, note: <>Commission: <Money amount={data.commission} /></> },
                { label: "Orders", value: data.orders },
                { label: "Products", value: data.products },
                { label: "Pending approvals", value: data.pendingProducts + data.pendingSellers },
              ]}
            />
            <StatStrip
              stats={[
                { label: "Users", value: data.users },
                { label: "Buyers", value: data.buyers },
                { label: "Sellers", value: data.sellers },
              ]}
            />
            <div className="grid gap-6 xl:grid-cols-2">
              <MoneyChart title="Monthly revenue" name="Revenue" kind="line" data={data.monthly.map(({ month, revenue }) => ({ month, amount: revenue }))} />
              <ChartCard title="Monthly sales" name="Products sold" data={data.monthly.map(({ month, sales }) => ({ label: formatMonth(month), value: sales }))} />
              <ChartCard title="New users" name="Registrations" data={data.registrations.map(({ month, users }) => ({ label: formatMonth(month), value: users }))} />
              <BarList title="Products by category" data={data.categories} />
            </div>
          </div>
        )}
      </Async>
    </>
  );
}
