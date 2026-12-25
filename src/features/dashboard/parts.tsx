"use client";

import { ArrowLeft, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Valance } from "@/components/art/counter";
import { Star } from "@/components/art/kit";
import { EmptyState } from "@/components/shared/empty-state";
import { formatMoney } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { messageOf } from "@/lib/forms";
import type { Amount } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Undoes the space around a page, so the night reaches the edges. The space is set in shell.tsx. */
const bleed = "-mx-4 -mt-6 px-4 sm:-mx-8 sm:px-8";

const sky = [
  [24, 74, 5, "#8f8bc8"],
  [96, 22, 9, "#ff8455"],
  [196, 86, 6, "#f6ebd8"],
  [262, 26, 7, "#8f8bc8"],
  [348, 56, 8, "#f6ebd8"],
] as const;
/** Stars above a page, on the side without words. They stand still: a dashboard is for work. */
const NightSky = () => (
  <svg aria-hidden className="pointer-events-none absolute top-0 right-0 hidden h-28 w-96 xl:block">
    {sky.map(([x, y, r, color]) => (
      <Star key={x} x={x} y={y} r={r} color={color} still />
    ))}
  </svg>
);

interface PageHeaderProps {
  title: ReactNode;
  text?: ReactNode;
  action?: ReactNode;
  /** Somebody who stands on the awning, on the right. */
  art?: ReactNode;
  /** The list this page belongs to. */
  back?: { href: string; label: string };
}

/** The top of a page: its name in the night, above the awning of the shop. */
export function PageHeader({ title, text, action, art, back }: PageHeaderProps) {
  return (
    <header className="mb-7 print:hidden">
      <div className={cn("night relative overflow-hidden bg-stage", bleed)}>
        <NightSky />
        <div className="relative flex items-end gap-x-6 pt-5 lg:min-h-38">
          <div className="flex min-w-0 flex-1 flex-wrap items-end justify-between gap-x-6 gap-y-4 self-center pb-7">
            <div className="min-w-0 max-sm:w-full">
              {back && (
                <Link href={back.href} className="mb-2 inline-flex items-center gap-2 font-medium text-dim hover:text-ink">
                  <ArrowLeft className="size-4" aria-hidden /> <span className="brush-hover">{back.label}</span>
                </Link>
              )}
              <h1 className={cn("text-[2rem] leading-[1.08] break-words sm:text-[2.6rem]", art && "max-sm:pr-26")}>{title}</h1>
              {text && <div className={cn("mt-2 max-w-xl text-dim", art && "max-sm:pr-24")}>{text}</div>}
            </div>
            {action && <div className="flex flex-wrap items-center gap-3 [&_.text-danger]:border-[#ffb09c]/60 [&_.text-danger]:text-[#ffb09c]">{action}</div>}
          </div>
          {art && (
            <div className="shrink-0 motion-safe:animate-[appear_520ms_cubic-bezier(0.3,1.5,0.5,1)] max-md:hidden *:h-34 *:w-auto max-sm:absolute max-sm:-top-1 max-sm:right-0 max-sm:block max-sm:animate-none max-sm:*:h-20">{art}</div>
          )}
        </div>
      </div>
      <Valance className="relative -mx-4 w-auto min-w-[calc(100%+2rem)] border-t-[3px] border-char sm:-mx-8 sm:min-w-[calc(100%+4rem)]" />
    </header>
  );
}

interface StageProps extends Pick<PageHeaderProps, "title" | "text" | "action"> {
  /** What stands on the counter. */
  children: ReactNode;
  /** Printed on the wood. */
  note?: ReactNode;
  className?: string;
}

/** The top of an overview: the counter of the shop, with real things on it. */
export function Stage({ title, text, action, children, note, className }: StageProps) {
  return (
    <header>
      <div className={cn("night relative overflow-x-clip bg-stage", bleed)}>
        <NightSky />
        <div className={cn("relative flex flex-col pt-6", className)}>
          <div className="mb-auto pb-8">
            <h1 className="text-[2.4rem] leading-[1.05] break-words sm:text-[3.4rem] md:max-xl:text-[2.8rem]">{title}</h1>
            {text && <p className="mt-3 max-w-md text-lg text-dim">{text}</p>}
            {action && <div className="mt-6 flex flex-wrap gap-3">{action}</div>}
          </div>
          {children}
        </div>
      </div>
      <div className="relative -mx-4 border-y-[3px] border-char bg-[#e9b878] px-4 text-char sm:-mx-8 sm:px-8">
        <div aria-hidden className="absolute inset-x-0 top-0 h-3.5 border-b-[3px] border-char/80 bg-[#f6d6a5]" />
        <div className="flex min-h-19 flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-6 pb-2.5 font-semibold brush-ink">{note}</div>
      </div>
      <Valance className="relative z-10 -mx-4 w-auto min-w-[calc(100%+2rem)] sm:-mx-8 sm:min-w-[calc(100%+4rem)]" />
    </header>
  );
}

export function Panel({ title, action, className, children }: { title?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("min-w-0 rounded-xl bg-surface p-5 sticker sm:p-6", className)}>
      {title && (
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-groovy text-2xl leading-tight tracking-normal">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** "See all" and the like, next to the name of a panel. */
export const PanelLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="font-semibold whitespace-nowrap brush">
    {children}
  </Link>
);

/** An amount in the visitor's currency. */
export function Money({ amount, className }: { amount: Amount; className?: string }) {
  return (
    <span className={cn("tabular-nums", className)}>
      <span className="in-bdt">{formatMoney(amount.BDT, "BDT")}</span>
      <span className="in-usd">{formatMoney(amount.USD, "USD")}</span>
    </span>
  );
}

export interface Tag {
  label: string;
  value: ReactNode;
  note?: ReactNode;
  icon: LucideIcon;
  /** Colour of the icon's corner. */
  tone: "pink" | "orange" | "yellow" | "green" | "blue" | "violet";
}

const tones: Record<Tag["tone"], string> = { pink: "bg-[#f7a3c0]", orange: "bg-[#ff9d6c]", yellow: "bg-[#ffcf73]", green: "bg-[#cbdc5d]", blue: "bg-[#a3c4ea]", violet: "bg-[#b4b0e2]" };
const turns = ["-rotate-[1.1deg]", "rotate-[0.8deg]", "-rotate-[0.6deg]", "rotate-[1.2deg]"];

/** The numbers of a page, on tags that hang from the awning. Under the pointer they swing. */
export function Tags({ tags, className }: { tags: Tag[]; className?: string }) {
  return (
    <dl className={cn("relative -mt-7 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:gap-x-4 xl:gap-x-6", tags.length % 3 ? "lg:grid-cols-4" : "sm:grid-cols-3", className)}>
      {tags.map(({ label, value, note, icon: Icon, tone }, index) => (
        <div key={label} className={cn("group flex origin-top flex-col max-sm:last:odd:col-span-2 motion-safe:hover:animate-[dangle_1.3s_ease-in-out]", turns[index % 4])}>
          <span aria-hidden className={cn("mx-auto w-[3px] bg-char", index % 2 ? "h-10" : "h-12", index > 1 && "max-sm:h-0", index > 2 && tags.length % 3 === 0 && "sm:h-0", index > 3 && "lg:h-0")} />
          <div className="relative flex-1 rounded-xl bg-surface px-4 pt-5 pb-4 sticker sm:px-5 lg:px-3.5 xl:px-5">
            <span aria-hidden className="absolute -top-[3px] left-1/2 h-3 w-6 -translate-x-1/2 rounded-b-full border-[3px] border-t-0 border-char bg-paper" />
            <div className="flex items-start justify-between gap-2">
              <dt className="leading-snug text-dim">{label}</dt>
              <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full border-[2.5px] border-char", tones[tone])}>
                <Icon className="size-4.5" strokeWidth={2.4} />
              </span>
            </div>
            <dd className="mt-1 text-[1.45rem] leading-tight font-extrabold break-words sm:text-[1.7rem] lg:max-xl:text-[1.3rem]">{value}</dd>
            {note && <dd className="mt-1 text-sm text-dim">{note}</dd>}
          </div>
        </div>
      ))}
    </dl>
  );
}

/** Facts about one thing: the name on the left, the answer on the right. */
export function Facts({ list, className }: { list: (readonly [name: string, value: ReactNode])[]; className?: string }) {
  return (
    <dl className={className}>
      {list.map(([name, value]) => (
        <div key={name} className="flex items-center justify-between gap-6 border-t-2 border-dotted border-char/25 py-2.5 first:border-0 first:pt-0">
          <dt className="shrink-0 text-dim">{name}</dt>
          <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Grey places for what is on its way. `whole`: the page has no name yet either. */
export function Waiting({ whole }: { whole?: boolean }) {
  return (
    <div role="status" aria-label="Loading">
      {whole && <PageHeader title={<span className="block h-10 w-64 max-w-full animate-pulse rounded-lg bg-ink/15" />} text={<span className="block h-5 w-80 max-w-full animate-pulse rounded-md bg-ink/10" />} />}
      <div className="grid gap-6">
        <Skeleton className="h-32 rounded-xl bg-ink/8" />
        <Skeleton className="h-72 rounded-xl bg-ink/8" />
      </div>
    </div>
  );
}

interface AsyncProps<T> {
  query: { data: T | undefined; isPending: boolean; isError: boolean; error: unknown; refetch: () => unknown };
  loading?: ReactNode;
  /** The page has no header of its own until the answer is there. */
  whole?: boolean;
  children: (data: T) => ReactNode;
}

/** Loading, error and content, the same way on every dashboard page. */
export function Async<T>({ query, loading, whole, children }: AsyncProps<T>) {
  if (query.data !== undefined) return children(query.data);
  if (query.isError) {
    return (
      <EmptyState title="This didn't load" text={messageOf(query.error)} className="bg-surface">
        <Button variant="outline" onClick={() => query.refetch()}>
          Try again
        </Button>
      </EmptyState>
    );
  }
  return loading ?? <Waiting whole={whole} />;
}
