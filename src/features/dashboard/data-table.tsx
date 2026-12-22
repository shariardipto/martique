"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import type { Page } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface Column<T> {
  head: string;
  cell: (row: T) => ReactNode;
  className?: string;
  /** Takes the full width on phones, without a label in front. */
  wide?: boolean;
}

export interface TableFilter {
  name: string;
  label: string;
  all: string;
  options: { value: string; label: string }[];
}

interface DataTableProps<T> {
  path: string;
  columns: Column<T>[];
  rowKey: (row: T) => string;
  search?: string;
  filters?: TableFilter[];
  empty: { title: string; text: string; action?: ReactNode };
  /** Extra controls next to the filters. */
  tools?: ReactNode;
  start?: Record<string, string>;
}

const ALL = "all";

/** Search, filters, pages, loading, empty and error for every list. On phones each row becomes a small card. */
export function DataTable<T>({ path, columns, rowKey, search, filters = [], empty, tools, start = {} }: DataTableProps<T>) {
  const [typed, setTyped] = useState("");
  const [query, setQuery] = useState<Record<string, string>>(start);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery((before) => ((before.q ?? "") === typed.trim() ? before : { ...before, q: typed.trim() }));
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [typed]);

  const params = new URLSearchParams({ limit: "10", page: String(page) });
  for (const [name, value] of Object.entries(query)) if (value) params.set(name, value);
  const address = `${path}?${params}`;
  const { data, isPending, isError, error, isPlaceholderData, refetch } = useQuery({
    queryKey: ["list", address],
    placeholderData: keepPreviousData,
    queryFn: ({ signal }) => api<Page<T>>(address, { signal }),
  });
  const narrowed = Object.values(query).some(Boolean);

  return (
    <section className="overflow-hidden rounded-xl bg-surface shadow-[0_0_0_1px_var(--line)]">
      {(search || filters.length > 0 || tools) && (
        <div className="flex flex-wrap items-center gap-3 border-b border-line p-4">
          {search && (
            <label className="relative min-w-52 flex-1 sm:max-w-sm">
              <span className="sr-only">{search}</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-dim" aria-hidden />
              <Input type="search" value={typed} maxLength={80} onChange={(event) => setTyped(event.target.value)} placeholder={search} className="pl-10" />
            </label>
          )}
          {filters.map(({ name, label, all, options }) => (
            <Select
              key={name}
              value={query[name] || ALL}
              onValueChange={(value) => {
                setQuery((before) => ({ ...before, [name]: value === ALL ? "" : value }));
                setPage(1);
              }}
            >
              <SelectTrigger aria-label={label} className="min-w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{all}</SelectItem>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
          {tools && <div className="ml-auto">{tools}</div>}
        </div>
      )}

      {isError && !data ? (
        <EmptyState title="This list didn't load" text={messageOf(error)} className="m-4">
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </EmptyState>
      ) : isPending ? (
        <div role="status" aria-label="Loading" className="grid gap-3 p-4">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-12" />
          ))}
        </div>
      ) : data!.data.length === 0 ? (
        narrowed ? (
          <EmptyState title="Nothing matches" text="Try a shorter search or another filter." className="m-4" />
        ) : (
          <EmptyState title={empty.title} text={empty.text} className="m-4">
            {empty.action}
          </EmptyState>
        )
      ) : (
        <div className={cn("overflow-x-auto transition-opacity", isPlaceholderData && "opacity-50")} aria-busy={isPlaceholderData}>
          <table className="w-full text-left text-[0.95rem] max-md:block">
            <thead className="max-md:sr-only">
              <tr className="border-b border-line">
                {columns.map(({ head, className }) => (
                  <th key={head} scope="col" className={cn("px-3 py-3 font-semibold whitespace-nowrap text-dim first:pl-4 last:pr-4", className)}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-md:block">
              {data!.data.map((row) => (
                <tr key={rowKey(row)} className="border-b border-line transition-colors last:border-0 hover:bg-soft/60 max-md:block max-md:px-4 max-md:py-4">
                  {columns.map(({ head, cell, className, wide }) => (
                    <td
                      key={head}
                      data-label={wide ? undefined : head}
                      className={cn(
                        "px-3 py-3.5 align-middle first:pl-4 last:pr-4 max-md:flex max-md:items-start max-md:gap-4 max-md:px-0 max-md:py-1.5",
                        !wide && "max-md:justify-between max-md:text-right max-md:before:shrink-0 max-md:before:text-dim max-md:before:content-[attr(data-label)]",
                        className,
                      )}
                    >
                      {cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data && data.meta.totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
          <p className="text-sm text-dim tabular-nums">{data.meta.total.toLocaleString("en")} in total</p>
          <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onPage={setPage} />
        </div>
      )}
    </section>
  );
}
