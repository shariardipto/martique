"use client";

import { Clock, Package, PackageCheck, PackageX, Receipt, Star, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Crate } from "@/components/art/counter";
import { EmptyState } from "@/components/shared/empty-state";
import { ReceiptLine, TillFrame } from "@/components/shared/till-frame";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { useProfile } from "@/features/sellers/seller-application";
import { formatMonth, plural } from "@/lib/format";
import { cn } from "@/lib/utils";
import { BRAND_HUE } from "@/theme/hue";
import { ChartCard, MoneyChart } from "../charts";
import { Async, Money, Panel, PanelLink, Stage, Tags } from "../parts";
import { useStats, type SellerStats } from "../use-stats";

type Best = SellerStats["bestSellers"][number];

const blocks = ["order-2 h-28 sm:h-36", "order-1 h-22 sm:h-28", "order-3 h-18 sm:h-21"];

/** The three best sellers on their steps. The list with all numbers is further down. */
function Podium({ best }: { best: Best[] }) {
  return (
    <ol aria-label="Best sellers" className="flex items-end justify-center gap-2 sm:gap-4 md:justify-start">
      {best.slice(0, 3).map((product, index) => (
        <li key={product.id} style={huedStyle(product.hue ?? BRAND_HUE)} className={cn("hued group flex w-1/3 max-w-52 flex-col", blocks[index]!.split(" ")[0])}>
          <div className="relative mx-auto w-[88%] origin-bottom rounded-t-[1.1rem] border-[3px] border-b-0 border-char bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-1 pb-2 transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:-translate-y-2 group-hover:-rotate-2 sm:p-1.5 sm:pb-3">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-[0.75rem] border-[3px] border-char bg-stage">
              <Image src={product.thumbnail} alt={product.name} fill sizes="220px" className="object-cover" />
            </span>
          </div>
          <div className={cn("relative grid place-items-center rounded-t-md border-[3px] border-b-0 border-char bg-[#fffaf0] text-char", blocks[index]!.split(" ").slice(1))}>
            <span aria-hidden className="absolute inset-x-0 top-0 h-2.5 border-b-[3px] border-char bg-pop" />
            <span className="pt-2 text-center leading-none">
              <span className={cn("block font-groovy", index ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl")}>{index + 1}</span>
              <span className="mt-1.5 block text-sm font-semibold">{product.sales} sold</span>
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}

function StoreTill({ data }: { data: SellerStats }) {
  const [before, now] = data.monthly.slice(-2);
  return (
    <TillFrame
      className="day"
      print={data.sales}
      receipt={
        <>
          <h2 className="font-groovy text-2xl leading-tight tracking-normal">Your earnings</h2>
          <dl className="mt-2.5 grid gap-1.5">
            <ReceiptLine name={formatMonth(before!.month)}>
              <Money amount={before!.earnings} />
            </ReceiptLine>
            <ReceiptLine name={`${formatMonth(now!.month)} so far`}>
              <Money amount={now!.earnings} />
            </ReceiptLine>
          </dl>
        </>
      }
      display={
        <p className="relative ml-auto text-right leading-none">
          <span className="block text-[0.95rem] font-semibold">All time</span>
          <Money amount={data.net} className="mt-1 block text-[1.9rem] font-extrabold" />
        </p>
      }
    >
      <Button asChild size="lg" className="w-full">
        <Link href="/dashboard/seller/products/add" data-buy="">
          Add product
        </Link>
      </Button>
      <p className="mt-3 text-center text-[0.95rem] font-medium">
        <PanelLink href="/dashboard/seller/earnings">See your earnings</PanelLink>
      </p>
    </TillFrame>
  );
}

const states = [
  { key: "pending", label: "Pending", icon: Clock, look: "bg-warning-soft text-warning", note: "An admin is looking" },
  { key: "approved", label: "Approved", icon: PackageCheck, look: "bg-success-soft text-success", note: "On sale" },
  { key: "rejected", label: "Rejected", icon: PackageX, look: "bg-danger-soft text-danger", note: "Can be repaired" },
] as const;

/** Where the products are on their way into the shop. */
const ProductStates = ({ products }: { products: SellerStats["products"] }) => (
  <Panel title="Your products" action={<PanelLink href="/dashboard/seller/products">See all</PanelLink>}>
    <ul className="grid gap-3">
      {states.map(({ key, label, icon: Icon, look, note }) => (
        <li key={key}>
          <Link href={`/dashboard/seller/products?status=${key}`} className="group flex items-center gap-4 rounded-lg border-[2.5px] border-outline bg-[#fffaf0] p-3 transition-colors hover:bg-[#fff1cf]">
            <span className={cn("grid size-11 shrink-0 place-items-center rounded-full border-[2.5px] border-outline", look)}>
              <Icon className="size-5" strokeWidth={2.4} aria-hidden />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block font-semibold">
                <span className="brush-hover">{label}</span>
              </span>
              <span className="text-sm text-dim">{note}</span>
            </span>
            <span className="text-2xl font-extrabold tabular-nums">{products[key]}</span>
          </Link>
        </li>
      ))}
    </ul>
  </Panel>
);

export function SellerOverview() {
  const stats = useStats("seller");
  const { data: profile } = useProfile();
  const data = stats.data;
  return (
    <>
      <Stage
        title={profile?.store?.name ?? "Your store"}
        text="Everything here comes from paid orders of your own products."
        className="md:min-h-112 md:*:first:pr-[20rem] xl:*:first:pr-[25rem]"
        note={data && data.bestSellers.length > 0 ? <span>Your best sellers</span> : null}
      >
        <div className="flex flex-col gap-x-10 gap-y-8 md:block">
          <div className="md:mr-[20.5rem] xl:mr-[25rem]">
            {data ? (
              data.bestSellers.length ? (
                <Podium best={data.bestSellers} />
              ) : (
                <div className="flex items-end gap-5">
                  <Crate className="-mb-1 h-40 w-auto shrink-0" />
                  <p className="max-w-56 pb-6 text-dim">Your first sale puts your best sellers here.</p>
                </div>
              )
            ) : (
              <div className="h-56 animate-pulse rounded-t-xl bg-ink/8" />
            )}
          </div>
          <div className="relative z-10 mx-auto w-full max-w-sm max-md:order-first md:absolute md:right-4 md:-bottom-1 md:w-[18rem] md:max-w-none xl:right-6 xl:w-[21.5rem]">{data ? <StoreTill data={data} /> : <div className="h-96 animate-pulse rounded-t-[1.9rem] bg-ink/10" />}</div>
        </div>
      </Stage>
      <Async query={stats}>
        {(data) => (
          <div className="grid gap-8">
            <Tags
              tags={[
                { label: "Sales", value: data.sales, note: "Paid orders", icon: Receipt, tone: "orange" },
                { label: "Estimated earnings", value: <Money amount={data.net} />, note: "After 10% commission", icon: Wallet, tone: "green" },
                { label: "Average rating", value: data.rating.count ? data.rating.average.toFixed(1) : "None yet", note: `From ${plural(data.rating.count, "review")}`, icon: Star, tone: "yellow" },
                { label: "Total products", value: data.products.total, note: data.products.archived ? `${data.products.archived} archived` : undefined, icon: Package, tone: "violet" },
              ]}
            />
            <div className="grid gap-6 xl:grid-cols-2">
              <MoneyChart title="Monthly earnings" name="Earnings" kind="line" data={data.monthly.map(({ month, earnings }) => ({ month, amount: earnings }))} />
              <ChartCard title="Monthly sales" name="Sales" data={data.monthly.map(({ month, sales }) => ({ label: formatMonth(month), value: sales }))} />
            </div>
            <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
              <Panel title="Best sellers" action={<PanelLink href="/dashboard/seller/sales">All sales</PanelLink>}>
                {data.bestSellers.length ? (
                  <ol>
                    {data.bestSellers.map((product, index) => (
                      <li key={product.id} className="flex items-center gap-3 border-t-2 border-dotted border-char/25 py-3 first:border-0 first:pt-0 last:pb-0 sm:gap-4">
                        <span aria-hidden className="w-6 text-center font-groovy text-2xl">
                          {index + 1}
                        </span>
                        <Image src={product.thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-18 shrink-0 rounded-md border-[2.5px] border-outline object-cover" />
                        <div className="min-w-0 flex-1 leading-snug">
                          <Link href={`/dashboard/seller/products/${product.id}`} className="brush-room line-clamp-3 font-semibold">
                            <span className="brush-hover">{product.name}</span>
                          </Link>
                          <span className="text-sm text-dim">{product.sales} sold</span>
                        </div>
                        <Money amount={product.net} className="font-bold" />
                      </li>
                    ))}
                  </ol>
                ) : (
                  <EmptyState title="No sales yet" text="Your best sellers will be listed here after the first paid order." />
                )}
              </Panel>
              <ProductStates products={data.products} />
            </div>
          </div>
        )}
      </Async>
    </>
  );
}
