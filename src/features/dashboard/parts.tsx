"use client";

import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { formatMoney } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { messageOf } from "@/lib/forms";
import type { Amount } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PageHeader({ title, text, action }: { title: string; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl leading-[1.1] font-extrabold sm:text-4xl">{title}</h1>
        {text && <p className="mt-2 max-w-2xl text-dim">{text}</p>}
      </div>
      {action && <div className="flex flex-wrap gap-3">{action}</div>}
    </div>
  );
}

export function Panel({ title, action, className, children }: { title?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("min-w-0 rounded-xl bg-surface p-5 shadow-[0_0_0_1px_var(--line)] sm:p-6", className)}>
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
    <dl className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line shadow-[0_0_0_1px_var(--line)]", stats.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4", className)}>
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
