"use client";

import type { ReactNode } from "react";
import { INK } from "@/components/art/kit";
import { Ribbon } from "@/components/art/ribbon";
import { EmptyState } from "@/components/shared/empty-state";
import { formatMoney } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { messageOf } from "@/lib/forms";
import type { Amount } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  text?: ReactNode;
  action?: ReactNode;
  /** A drawing: the heading becomes a night banner with a rainbow. For overview pages. */
  art?: ReactNode;
}

export function PageHeader({ title, text, action, art }: PageHeaderProps) {
  return (
    <div className={cn("mb-8 flex flex-wrap items-end justify-between gap-4", art && "night sticker relative items-center overflow-hidden rounded-2xl bg-stage px-6 py-8 sm:px-9 sm:py-10 lg:min-h-52 lg:pr-72")}>
      {art && (
        <>
          <svg viewBox="0 0 1100 220" aria-hidden fill="none" stroke={INK} strokeWidth={3} preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-0 hidden size-full lg:block">
            <Ribbon id="banner" width={[17, 20]} shade={[560, 0, 1100, 200]} points={[[590, -70], [620, 20], [690, 90], [790, 110], [880, 70], [950, 40], [1030, 70], [1070, 150], [1090, 260]]} />
          </svg>
          <div className="absolute right-12 -bottom-2 hidden h-46 *:h-full *:w-auto lg:block">{art}</div>
        </>
      )}
      <div className="relative">
        <h1 className={cn("text-3xl leading-[1.1] font-extrabold sm:text-4xl", art && "sm:text-5xl")}>{title}</h1>
        {text && <p className={cn("mt-2 max-w-2xl text-dim", art && "max-w-md font-medium")}>{text}</p>}
      </div>
      {action && <div className="relative flex flex-wrap gap-3">{action}</div>}
    </div>
  );
}

export function Panel({ title, action, className, children }: { title?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("min-w-0 rounded-xl bg-surface p-5 sticker sm:p-6", className)}>
      {title && (
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** An amount in the visitor's currency. */
export function Money({ amount, className }: { amount: Amount; className?: string }) {
  return (
    <span className={cn("tabular-nums", className)}>
      <span className="in-bdt">{formatMoney(amount.BDT, "BDT")}</span>
      <span className="in-usd">{formatMoney(amount.USD, "USD")}</span>
    </span>
  );
}

export interface Stat {
  label: string;
  value: ReactNode;
  note?: ReactNode;
}

/** The numbers of an overview page, on one card with lines between them. */
export function StatStrip({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line sticker", stats.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4", className)}>
      {stats.map(({ label, value, note }) => (
        <div key={label} className="flex flex-col bg-surface p-5 last:odd:col-span-2 sm:p-6 lg:last:odd:col-span-1">
          <dt className="text-dim">{label}</dt>
          <dd className="mt-1 font-display text-2xl font-extrabold break-words sm:text-3xl">{value}</dd>
          {note && <dd className="mt-1 text-sm text-dim">{note}</dd>}
        </div>
      ))}
    </dl>
  );
}

interface AsyncProps<T> {
  query: { data: T | undefined; isPending: boolean; isError: boolean; error: unknown; refetch: () => unknown };
  loading?: ReactNode;
  children: (data: T) => ReactNode;
}

/** Loading, error and content, the same way on every dashboard page. */
export function Async<T>({ query, loading, children }: AsyncProps<T>) {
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
  return (
    loading ?? (
      <div role="status" aria-label="Loading" className="grid gap-5">
        <Skeleton className="h-32 bg-ink/8" />
        <Skeleton className="h-72 bg-ink/8" />
      </div>
    )
  );
}
