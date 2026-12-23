"use client";

import { Fold } from "@/components/art/people";
import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { formatMoney } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { formatDate, formatDateTime } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { Async, Money, PageHeader, Panel, StatStrip } from "../parts";
import { useStats } from "../use-stats";

export function RecentlyViewed() {
  const { user } = useUser();
  const { data = [] } = useQuery({
    queryKey: ["viewed", user?.id],
    enabled: Boolean(user),
    queryFn: () => api<{ data: Product[] }>("/me/viewed").then(({ data }) => data),
  });
  if (!data.length) return null;
  return (
    <section>
      <h2 className="mb-5 text-xl font-extrabold">Recently viewed</h2>
      <ProductGrid products={data.slice(0, 3)} />
    </section>
  );
}

export function BuyerOverview() {
  const { user } = useUser();
  const stats = useStats("buyer");
  return (
    <>
      <PageHeader
        art={<Fold />}
        title={user ? `Hello, ${user.name.split(" ")[0]}` : "Overview"}
        text="Everything you've bought, in one place."
        action={
          <Button asChild>
            <Link href="/explore">Explore products</Link>
          </Button>
        }
      />
      <Async query={stats}>
        {(data) => (
          <div className="grid gap-6">
            <StatStrip
              stats={[
                { label: "Purchases", value: data.purchases },
                { label: "Total spent", value: <Money amount={data.spent} /> },
                { label: "Products to download", value: data.downloadable },
                { label: "Reviews written", value: data.reviews },
              ]}
            />
            <div className="grid gap-6 xl:grid-cols-2">
              <Panel title="Recent purchases" action={<Link href="/dashboard/buyer/purchases" className="font-semibold underline underline-offset-4">See all</Link>}>
                {data.recentPurchases.length ? (
                  <ul>
                    {data.recentPurchases.map((order) => (
                      <li key={order.id} className="group relative flex items-center gap-4 border-t border-line py-3.5 first:border-0 first:pt-0">
                        <Image src={order.items[0]!.thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-16 rounded-sm object-cover" />
                        <div className="min-w-0 flex-1">
                          <Link href={`/dashboard/buyer/purchases/${order.id}`} className="block truncate font-semibold after:absolute after:inset-0 group-hover:underline">
                            {order.items[0]!.name}
                            {order.items.length > 1 && ` and ${order.items.length - 1} more`}
                          </Link>
                          <span className="text-sm text-dim">{formatDate(order.paidAt)}</span>
                        </div>
                        <span className="font-semibold tabular-nums">{formatMoney(order.total, order.currency)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState title="No purchases yet" text="Your first one will show up here." />
                )}
              </Panel>
              <Panel title="Recently downloaded" action={<Link href="/dashboard/buyer/downloads" className="font-semibold underline underline-offset-4">All downloads</Link>}>
                {data.recentDownloads.length ? (
                  <ul>
                    {data.recentDownloads.map((item) => (
                      <li key={item.name + item.at} className="flex items-center gap-4 border-t border-line py-3.5 first:border-0 first:pt-0">
                        <Image src={item.thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-16 rounded-sm object-cover" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{item.name}</p>
                          <p className="text-sm text-dim">{formatDateTime(item.at)}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState title="Nothing downloaded yet" text="Files you download will be listed here with the date." />
                )}
              </Panel>
            </div>
            <RecentlyViewed />
          </div>
        )}
      </Async>
    </>
  );
}
