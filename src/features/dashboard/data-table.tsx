"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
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
  /**
   * Its place on a card. On top `when` on the left and `mark` on the right, then the `title`. Then the facts side by side, each with its name: that's every
   * column without a place. Then `text` over the full width, and the `actions` at the bottom.
   */
  card?: "when" | "mark" | "title" | "text" | "actions";
  /** A fact that needs more room than the one next to it. */
  broad?: boolean;
  /** Only in the table, or only on the card. */
  only?: "table" | "card";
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

/* A card is a grid of twelve columns. Its rows are shared with the card next to it, so the same things are at the same height. */
const looks = {
  when: "@max-list:before:content-[attr(data-label)_'_'] @max-[19rem]:before:hidden @max-list:pt-3 @max-list:pl-4 @max-list:text-[0.8125rem] @max-list:leading-7 @max-list:text-dim",
  mark: "@max-list:flex @max-list:min-h-10 @max-list:items-center @max-list:justify-self-end @max-list:pt-3 @max-list:pr-4",
  title: "@max-list:px-4 @max-list:pt-2.5 @max-list:pb-3.5",
  text: "@max-list:px-4 @max-list:pb-3.5",
  actions: "@max-list:self-end @max-list:px-4 @max-list:pb-4",
  fact: "@max-list:border-line/70 @max-list:bg-soft/55 @max-list:px-3 @max-list:py-2.5 @max-list:before:mb-0.5 @max-list:before:block @max-list:before:text-xs @max-list:before:font-medium @max-list:before:text-dim @max-list:before:content-[attr(data-label)]",
};

/** Where every column goes on a card, and how many rows that takes. */
function layOut<T>(columns: Column<T>[]) {
  const on = columns.filter(({ only }) => only !== "table");
  const spots = new Map<Column<T>, { style: CSSProperties; look: string }>();
  let row = 1;
  const top = on.filter(({ card }) => card === "when" || card === "mark");
  for (const column of top) spots.set(column, { style: { gridArea: column.card === "when" ? "1 / 1 / 2 / 9" : "1 / 5 / 2 / 13" }, look: looks[column.card as "when"] });
  if (top.length) row += 1;
  /** `space`: what is above the first of them. */
  const full = (place: "title" | "text" | "actions", space?: string | false) => {
    on.filter(({ card }) => card === place).forEach((column, index) => spots.set(column, { style: { gridArea: `${row} / 1 / ${++row} / 13` }, look: cn(looks[place], !index && space) }));
  };
  full("title", !top.length && "@max-list:pt-4");
  const facts = on.filter(({ card }) => !card);
  const across = facts.length === 4 ? 2 : Math.min(3, facts.length);
  facts.forEach((column, index) => {
    const at = index % across;
    const wide = (fact?: Column<T>) => (across === 2 && facts.some(({ broad }) => broad) ? (fact?.broad ? 8 : 4) : 12 / across);
    const start = 1 + facts.slice(index - at, index).reduce((sum, fact) => sum + wide(fact), 0);
    spots.set(column, {
      style: { gridArea: `${row} / ${start} / ${row + 1} / ${start + wide(column)}` },
      look: cn(looks.fact, "@max-list:border-t-2", index >= facts.length - across && "@max-list:border-b-2", at ? "@max-list:border-l-2 @max-list:pr-1.5" : "@max-list:pl-4", across === 1 && "@max-list:flex @max-list:items-center @max-list:justify-between @max-list:pr-4 @max-list:before:mb-0 @max-list:before:text-sm"),
    });
    if (at === across - 1 || index === facts.length - 1) row += 1;
  });
  full("text", facts.length > 0 && "@max-list:pt-3");
  // Not every row has a text. The column of the text has to be right before the buttons for this.
  full("actions", facts.length > 0 && (on.some(({ card }) => card === "text") ? "@max-list:[td:empty+&]:pt-3.5" : "@max-list:pt-3.5"));
  return { spots, rows: row - 1 };
}

/** The buttons of a row. The ones with only a picture are at the end, under each other in a table. On a card the ones with words fill the line together. */
export const RowActions = ({ children }: { children: ReactNode }) => (
  <span className="flex items-center gap-2 @list:[&>:nth-child(1_of_[data-size=icon-sm])]:ml-auto @max-list:flex-wrap @max-list:gap-x-2.5 @max-list:pl-1 @max-list:*:data-[size=icon-sm]:-mx-1 @max-list:*:data-[size=icon-sm]:size-10 @max-list:*:data-[size=sm]:h-10 @max-list:*:data-[size=sm]:flex-auto @max-list:*:data-[size=sm]:px-2">{children}</span>
);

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
    <div role="group" aria-label={label} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] @list:mx-0 @list:px-0">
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

  const { spots, rows } = layOut(columns);

  const openRow = (event: MouseEvent<HTMLElement>, row: T) => {
    if (!rowHref || (event.target as HTMLElement).closest("a, button, input, [role=dialog], [role=combobox]") || !event.currentTarget.contains(event.target as Node) || window.getSelection()?.toString()) return;
    router.push(rowHref(row));
  };

  return (
    <section ref={top} className="@container scroll-mt-24 rounded-xl bg-surface sticker">
      {(search || filters.length > 0 || tools) && (
        <div className="flex flex-col gap-3 border-b-[3px] border-outline p-4 @list:flex-row @list:flex-wrap @list:items-center">
          {search && (
            <label className="relative @list:w-64 @6xl:w-72">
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
          {tools && <div className="@list:ml-auto">{tools}</div>}
        </div>
      )}

      {isError && !data ? (
        <EmptyState title="This list didn't load" text={messageOf(error)} className="m-4">
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </EmptyState>
      ) : isPending ? (
        <div role="status" aria-label="Loading" className="grid gap-4 p-4 @2xl:grid-cols-2 @list:grid-cols-1 @list:gap-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-48 rounded-lg @list:h-13" />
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
        <div className={cn("transition-opacity @list:overflow-x-auto", isPlaceholderData && "opacity-50")} aria-busy={isPlaceholderData}>
          <table className="w-full text-left text-[0.95rem] @max-list:block">
            <thead className="@max-list:sr-only">
              <tr className="bg-soft/70">
                {columns.map(({ head, className, only }) => (
                  <th key={head} scope="col" className={cn(only === "card" && "@list:hidden", only === "table" && "@max-list:hidden", "px-3 py-2.5 text-sm font-semibold whitespace-nowrap text-dim first:pl-5 last:pr-5", className)}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="@max-list:grid @max-list:gap-x-4 @max-list:p-4 @max-list:pb-0 @max-list:@2xl:grid-cols-2">
              {data!.data.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={(event) => openRow(event, row)}
                  style={{ gridRow: `span ${rows}` }}
                  className={cn(
                    "transition-colors @list:border-t-2 @list:border-line/60 @list:hover:bg-[#fff1cf] @max-list:mb-4 @max-list:grid @max-list:grid-cols-12 @max-list:grid-rows-subgrid @max-list:overflow-hidden @max-list:rounded-lg @max-list:border-[2.5px] @max-list:border-outline @max-list:bg-[#fffaf0]",
                    rowHref && "cursor-pointer @max-list:hover:bg-[#fff4d9]",
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.head}
                      data-label={column.card === "when" ? column.head.replace("Date", "") : column.card ? undefined : column.head}
                      style={spots.get(column)?.style}
                      className={cn(
                        "align-middle @list:px-3 @list:py-3 @list:first:pl-5 @list:last:pr-5 @max-list:min-w-0 @max-list:empty:hidden",
                        column.only === "table" && "@max-list:hidden",
                        column.only === "card" && "@list:hidden",
                        spots.get(column)?.look,
                        column.className,
                      )}
                    >
                      {column.cell(row)}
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
