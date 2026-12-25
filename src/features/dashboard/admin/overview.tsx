"use client";

import { Package, Receipt, Store, UserRound, UsersRound, Wallet } from "lucide-react";
import Link from "next/link";
import { Tray } from "@/components/art/office";
import { TubeAtDesk } from "@/components/art/people";
import { formatMonth } from "@/lib/format";
import { ChartCard, MoneyChart, ShelfList } from "../charts";
import { Async, Money, Stage, Tags } from "../parts";
import { useStats } from "../use-stats";

/** Everything that waits for a decision, in one tray each. A tray opens its list. */
function Trays({ trays }: { trays: { label: string; href: string; count: number }[] }) {
  return (
    <ul className="relative z-10 -mb-[4.6rem] grid grid-cols-3 gap-3 sm:gap-6 lg:max-w-[23.5rem] lg:gap-4 xl:max-w-[30rem] min-[1400px]:max-w-[38rem] min-[1400px]:gap-6">
      {trays.map(({ label, href, count }) => (
        <li key={label}>
          <Link href={count ? `${href}?status=pending` : href} className="group flex h-full flex-col text-center text-char">
            <span className="relative mt-auto block transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:-translate-y-1.5">
              <Tray papers={count} className="w-full" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 grid h-9 min-w-9 place-items-center rounded-full border-[3px] border-char bg-[#ff8a57] px-2 text-lg font-extrabold tabular-nums sm:h-11 sm:min-w-11 sm:text-xl">
                  {count}
                </span>
              )}
            </span>
            <span className="mt-3.5 flex h-13 items-start justify-center text-[0.95rem] leading-tight font-semibold max-sm:text-sm">
              <span className="brush-hover brush-ink">{label}</span>
              {!count && <span className="sr-only">, nothing waiting</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AdminOverview() {
  const stats = useStats("admin");
  const waiting = stats.data && stats.data.pendingProducts + stats.data.pendingSellers + (stats.data.pendingBadges ?? 0);
  return (
    <>
      <Stage
        title={waiting === undefined ? "Overview" : waiting ? `${waiting} pending ${waiting === 1 ? "approval" : "approvals"}` : "All done"}
        text={waiting ? "Open a tray to look at them one by one." : waiting === 0 ? "Nothing is waiting for you right now." : "Counting."}
        className="lg:min-h-88"
      >
        <Trays
          trays={[
            { label: "Products", href: "/dashboard/admin/products", count: stats.data?.pendingProducts ?? 0 },
            { label: "Seller applications", href: "/dashboard/admin/sellers", count: stats.data?.pendingSellers ?? 0 },
            { label: "Verification", href: "/dashboard/admin/verifications", count: stats.data?.pendingBadges ?? 0 },
          ]}
        />
        <TubeAtDesk mood={waiting === 0 ? "done" : "hello"} reading={0} className="absolute right-0 bottom-0 hidden h-50 w-auto lg:block xl:right-4 xl:h-74" />
      </Stage>
      <Async query={stats}>
        {(data) => (
          <div className="grid gap-8">
            <Tags
              className="2xl:grid-cols-6"
              tags={[
                { label: "Verified gross revenue", value: <Money amount={data.revenue} />, note: <>Commission <Money amount={data.commission} /></>, icon: Wallet, tone: "green" },
                { label: "Orders", value: data.orders, note: "Paid or not", icon: Receipt, tone: "orange" },
                { label: "Products", value: data.products, note: "In every status", icon: Package, tone: "violet" },
                { label: "Users", value: data.users, note: "With admins", icon: UsersRound, tone: "blue" },
                { label: "Buyers", value: data.buyers, icon: UserRound, tone: "pink" },
                { label: "Sellers", value: data.sellers, icon: Store, tone: "yellow" },
              ]}
            />
            <div className="grid gap-6 xl:grid-cols-2">
              <MoneyChart title="Monthly revenue" name="Revenue" kind="line" data={data.monthly.map(({ month, revenue }) => ({ month, amount: revenue }))} />
              <ChartCard title="Monthly sales" name="Products sold" data={data.monthly.map(({ month, sales }) => ({ label: formatMonth(month), value: sales }))} />
              <ChartCard title="New users" name="Registrations" data={data.registrations.map(({ month, users }) => ({ label: formatMonth(month), value: users }))} />
              <ShelfList title="Products by category" data={data.categories} href="/dashboard/admin/categories" />
            </div>
          </div>
        )}
      </Async>
    </>
  );
}
