"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowDownToLine, MessageSquareText, ShoppingBag, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EmptyTrolley } from "@/components/art/checkout";
import { Fold } from "@/components/art/people";
import { EmptyState } from "@/components/shared/empty-state";
import { formatMoney } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { formatDate, formatDateTime } from "@/lib/format";
import type { Product } from "@/lib/types";
import { DownloadButton } from "../download-button";
import { Async, Money, Panel, PanelLink, Stage, Tags } from "../parts";
import { ShelfBox } from "../shelf-box";
import { useStats } from "../use-stats";
import { useDownloads } from "./downloads";

function RecentlyViewed() {
  const { user } = useUser();
  const { data = [] } = useQuery({
    queryKey: ["viewed", user?.id],
    enabled: Boolean(user),
    queryFn: () => api<{ data: Product[] }>("/me/viewed").then(({ data }) => data),
  });
  if (!data.length) return null;
  return (
    <section>
      <h2 className="mb-6 font-groovy text-3xl tracking-normal">Recently viewed</h2>
      <ProductGrid products={data.slice(0, 4)} className="lg:[&>li:nth-child(4)]:hidden" />
    </section>
  );
}

const thumbnail = "aspect-[4/3] w-18 shrink-0 rounded-md border-[2.5px] border-outline object-cover";
const row = "group relative flex items-center gap-4 border-t-2 border-dotted border-char/25 py-3 first:border-0 first:pt-0 last:pb-0";

/** The newest products on the counter, ready to take home. */
function Shelf() {
  const { data } = useDownloads();
  if (data && !data.length) {
    return (
      <div className="flex justify-center lg:absolute lg:right-6 lg:bottom-0">
        <EmptyTrolley className="-mb-1 w-56 sm:w-64" />
      </div>
    );
  }
  return (
    <div className="flex items-end gap-6">
      <ul className="relative z-10 -mx-4 -mb-3 flex min-w-0 flex-1 snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pt-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 sm:overflow-visible sm:px-0">
        {data
          ? data.slice(0, 4).map((item, index) => (
              <li key={item.orderId + item.productId} className="w-44 shrink-0 snap-start sm:w-auto lg:max-xl:nth-4:hidden">
                <ShelfBox thumbnail={item.thumbnail} hue={item.hue} eager={index < 2}>
                  <div className="flex min-h-13 flex-1 items-center px-3 py-1.5">
                    <p className="line-clamp-3 text-[0.95rem] leading-tight font-bold">{item.name}</p>
                  </div>
                  {item.available ? <DownloadButton front orderId={item.orderId} productId={item.productId} name={item.name} /> : <p className="mt-auto px-3 pb-2.5 text-sm text-danger">File no longer available</p>}
                </ShelfBox>
              </li>
            ))
          : Array.from({ length: 4 }, (_, i) => <li key={i} className="h-52 w-44 shrink-0 animate-pulse rounded-xl bg-ink/10 sm:w-auto lg:max-xl:nth-4:hidden" />)}
      </ul>
      <Fold className="-mb-1 hidden h-52 w-auto shrink-0 lg:block xl:h-58" />
    </div>
  );
}

export function BuyerOverview() {
  const { user } = useUser();
  const stats = useStats("buyer");
  const nothing = stats.data?.downloadable === 0;
  return (
    <>
      <Stage
        title={user ? `Hello, ${user.name.split(" ")[0]}` : "Hello"}
        text={nothing ? "Your shelf is still empty. What you buy will stand here." : "Everything you've bought is on your shelf."}
        action={
          <Button asChild>
            <Link href="/explore">Explore products</Link>
          </Button>
        }
        note={
          !nothing && (
            <>
              <span>Newest first</span>
              <PanelLink href="/dashboard/buyer/downloads">All downloads</PanelLink>
            </>
          )
        }
      >
        <Shelf />
      </Stage>
      <Async query={stats}>
        {(data) => (
          <div className="grid gap-8">
            <Tags
              tags={[
                { label: "Purchases", value: data.purchases, icon: ShoppingBag, tone: "orange" },
                { label: "Total spent", value: <Money amount={data.spent} />, icon: Wallet, tone: "green" },
                { label: "To download", value: data.downloadable, icon: ArrowDownToLine, tone: "blue" },
                { label: "Reviews written", value: data.reviews, icon: MessageSquareText, tone: "yellow" },
              ]}
            />
            <div className="grid items-start gap-6 xl:grid-cols-2">
              <Panel title="Recent purchases" action={<PanelLink href="/dashboard/buyer/purchases">See all</PanelLink>}>
                {data.recentPurchases.length ? (
                  <ul>
                    {data.recentPurchases.map((order) => (
                      <li key={order.id} className={row}>
                        <Image src={order.items[0]!.thumbnail} alt="" width={96} height={72} className={thumbnail} />
                        <div className="min-w-0 flex-1">
                          <Link href={`/dashboard/buyer/purchases/${order.id}`} className="brush-room line-clamp-3 leading-snug font-semibold after:absolute after:inset-0">
                            <span className="brush-hover">
                              {order.items[0]!.name}
                              {order.items.length > 1 && ` and ${order.items.length - 1} more`}
                            </span>
                          </Link>
                          <span className="text-sm text-dim">{formatDate(order.paidAt)}</span>
                        </div>
                        <span className="font-bold tabular-nums">{formatMoney(order.total, order.currency)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState title="No purchases yet" text="Your first one will show up here." />
                )}
              </Panel>
              <Panel title="Recently downloaded" action={<PanelLink href="/dashboard/buyer/downloads">See all</PanelLink>}>
                {data.recentDownloads.length ? (
                  <ul>
                    {data.recentDownloads.map((item) => (
                      <li key={item.name + item.at} className={row}>
                        <Image src={item.thumbnail} alt="" width={96} height={72} className={thumbnail} />
                        <div className="min-w-0">
                          <p className="line-clamp-3 leading-snug font-semibold">{item.name}</p>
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
