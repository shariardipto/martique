"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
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
  /** On a card it takes the full width. `plain`: also without its name above it. `actions`: the buttons, at the end on the right. */
  wide?: boolean | "plain" | "actions";
}

export interface TableFilter {
  name: string;
  label: string;
  all: string;
  options: { value: string; label: string }[];
  /** Many or long options go in a list to open. Otherwise all of them are on the page as keys. */
  list?: boolean;
}

interface DataTableProps<T> {
  /** May have a question of its own already: "/products?sort=popular". */
  path: string;
  columns: Column<T>[];
  rowKey: (row: T) => string;
  /** A click anywhere on the row opens this. The row also needs a link of its own, for the keyboard. */
  rowHref?: (row: T) => string;
  /** What the search looks in: "Order ID or product". */
  search?: string;
  filters?: TableFilter[];
  empty: { title: string; text: string; action?: ReactNode };
  /** Extra controls next to the filters. */
  tools?: ReactNode;
}

const ALL = "all";

/** The filters of a list are in the address, so a link can open "pending products", and going back finds the list as it was. */
function useAddress(names: string[]) {
  const params = useSearchParams();
  const change = (changes: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search);
    next.delete("page");
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value);
      else next.delete(name);
    }
    window.history.replaceState(null, "", next.size ? `?${next}` : window.location.pathname);
  };
  const query = Object.fromEntries(names.map((name) => [name, params.get(name) ?? ""]));
  return { query, page: Math.max(1, Number(params.get("page")) || 1), change };
}

function Keys({ filter: { label, all, options }, value, onPick }: { filter: TableFilter; value: string; onPick: (value: string) => void }) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] @4xl:mx-0 @4xl:px-0">
      {[{ value: "", label: all }, ...options].map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onPick(option.value)}
          className="h-9 shrink-0 rounded-full border-[2.5px] border-transparent px-3 text-sm font-semibold whitespace-nowrap transition-colors hover:bg-ink/8 aria-pressed:border-outline aria-pressed:bg-pop aria-pressed:text-char"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Search, filters, pages, loading, empty and error for every list. Where a table has no room, every row becomes a card. */
export function DataTable<T>({ path, columns, rowKey, rowHref, search, filters = [], empty, tools }: DataTableProps<T>) {
  const router = useRouter();
  const top = useRef<HTMLElement>(null);
  const { query, page, change } = useAddress(["q", ...filters.map(({ name }) => name)]);
  const [typed, setTyped] = useState(query.q!);
  const asked = useRef(query.q!);

  // A link in the menu, or the back button, changes the address. The field follows.
  useEffect(() => {
    if (query.q === asked.current) return;
    asked.current = query.q!;
    setTyped(query.q!);
  }, [query.q]);

  // The list asks when somebody stops typing.
  useEffect(() => {
    const words = typed.trim();
    if (words === asked.current) return;
    const timer = setTimeout(() => {
      asked.current = words;
      change({ q: words });
    }, 300);
    return () => clearTimeout(timer);
  });

  const params = new URLSearchParams({ limit: "10", page: String(page) });
  for (const [name, value] of Object.entries(query)) if (value) params.set(name, value);
  const address = `${path}${path.includes("?") ? "&" : "?"}${params}`;
  const { data, isPending, isError, error, isPlaceholderData, refetch } = useQuery({
    queryKey: ["list", address],
    placeholderData: keepPreviousData,
    queryFn: ({ signal }) => api<Page<T>>(address, { signal }),
  });
  const narrowed = Object.values(query).some(Boolean);
  const clear = () => {
    asked.current = "";
    setTyped("");
    change(Object.fromEntries(Object.keys(query).map((name) => [name, ""])));
  };

  const openRow = (event: MouseEvent<HTMLElement>, row: T) => {
    if (!rowHref || (event.target as HTMLElement).closest("a, button, input, [role=dialog], [role=combobox]") || !event.currentTarget.contains(event.target as Node) || window.getSelection()?.toString()) return;
    router.push(rowHref(row));
  };

  return (
    <section ref={top} className="@container scroll-mt-24 rounded-xl bg-surface sticker">
      {(search || filters.length > 0 || tools) && (
        <div className="flex flex-col gap-3 border-b-[3px] border-outline p-4 @4xl:flex-row @4xl:flex-wrap @4xl:items-center">
          {search && (
            <label className="relative @4xl:w-64 @6xl:w-72">
              <span className="sr-only">Search: {search}</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-dim" aria-hidden />
              <Input type="search" value={typed} maxLength={80} onChange={(event) => setTyped(event.target.value)} placeholder={search} className="rounded-full border-[2.5px] bg-[#fffaf0] pr-3 pl-11 text-[0.95rem] max-sm:text-base" />
            </label>
          )}
          {filters.map((filter) =>
            filter.list ? (
              <Select key={filter.name} value={query[filter.name] || ALL} onValueChange={(value) => change({ [filter.name]: value === ALL ? "" : value })}>
                <SelectTrigger aria-label={filter.label} className="max-w-full min-w-44 rounded-full border-[2.5px] bg-[#fffaf0]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>{filter.all}</SelectItem>
                  {filter.options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Keys key={filter.name} filter={filter} value={query[filter.name]!} onPick={(value) => change({ [filter.name]: value })} />
            ),
          )}
          {tools && <div className="@4xl:ml-auto">{tools}</div>}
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
          {Array.from({ length: 7 }, (_, i) => (
            <Skeleton key={i} className="h-13 rounded-lg" />
          ))}
        </div>
      ) : data!.data.length === 0 ? (
        narrowed || page > 1 ? (
          <EmptyState title="Nothing matches" text="Try a shorter search or another filter." className="m-4">
            <Button variant="outline" onClick={clear}>
              <X /> Show everything
            </Button>
          </EmptyState>
        ) : (
          <EmptyState title={empty.title} text={empty.text} className="m-4">
            {empty.action}
          </EmptyState>
        )
      ) : (
        <div className={cn("transition-opacity @4xl:overflow-x-auto", isPlaceholderData && "opacity-50")} aria-busy={isPlaceholderData}>
          <table className="w-full text-left text-[0.95rem] @max-4xl:block">
            <thead className="@max-4xl:sr-only">
              <tr className="bg-soft/70">
                {columns.map(({ head, className }) => (
                  <th key={head} scope="col" className={cn("px-3 py-2.5 text-sm font-semibold whitespace-nowrap text-dim first:pl-5 last:pr-5", className)}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="@max-4xl:grid @max-4xl:gap-4 @max-4xl:p-4 @max-4xl:@2xl:grid-cols-2">
              {data!.data.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={(event) => openRow(event, row)}
                  className={cn(
                    "transition-colors @4xl:border-t-2 @4xl:border-line/60 @4xl:hover:bg-[#fff1cf] @max-4xl:flex @max-4xl:flex-wrap @max-4xl:content-start @max-4xl:gap-x-4 @max-4xl:gap-y-3 @max-4xl:rounded-lg @max-4xl:border-[2.5px] @max-4xl:border-outline/85 @max-4xl:bg-[#fffaf0] @max-4xl:p-4",
                    rowHref && "cursor-pointer",
                  )}
                >
                  {columns.map(({ head, cell, className, wide }) => (
                    <td
                      key={head}
                      data-label={typeof wide === "string" ? undefined : head}
                      className={cn(
                        "align-middle empty:hidden @4xl:px-3 @4xl:py-3 @4xl:first:pl-5 @4xl:last:pr-5 @4xl:empty:table-cell @max-4xl:min-w-0",
                        wide === "actions" ? "@max-4xl:ml-auto @max-4xl:self-end" : wide ? "@max-4xl:w-full" : "@max-4xl:w-[calc(50%-0.55rem)]",
                        typeof wide !== "string" && "@max-4xl:before:mb-0.5 @max-4xl:before:block @max-4xl:before:text-xs @max-4xl:before:font-medium @max-4xl:before:text-dim @max-4xl:before:content-[attr(data-label)]",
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
      {data && data.data.length > 0 && (
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-t-2 border-line/60 px-5 py-2.5">
          <p className="text-sm font-medium text-dim tabular-nums">{data.meta.total.toLocaleString("en")} in total</p>
          <Pagination
            page={data.meta.page}
            totalPages={data.meta.totalPages}
            onPage={(next) => {
              change({ page: next > 1 ? String(next) : "" });
              if (top.current!.getBoundingClientRect().top < 0) top.current!.scrollIntoView();
            }}
          />
        </div>
      )}
    </section>
  );
}
