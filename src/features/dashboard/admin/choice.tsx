"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, ListOrdered, Loader2, Plus, TrendingUp, X, type LucideIcon } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAction } from "../actions";
import { DataTable, RowActions, type Column, type TableFilter } from "../data-table";
import { Async } from "../parts";
import { useUnsaved } from "../use-unsaved";
import { refreshHome } from "./refresh-home";

/* What a part of the home page shows: automatic, or picked and put in order by an admin. For featured products and featured creators. */

type Mode = "auto" | "manual";
interface Item {
  slug: string;
  name: string;
}
interface Saved<T> {
  mode: Mode;
  picked: T[];
  /** What is there when nobody picks. */
  best: T[];
  places: number;
  changedBy: string | null;
  changedAt: string | null;
}

export interface ChoiceProps<T extends Item> {
  /** Where the choice is kept. */
  path: string;
  /** What it's about, in the plural: "creators". */
  what: string;
  /** What the two ways mean. */
  auto: string;
  manual: string;
  /** The order when nobody picks. */
  order: string;
  /** What to do while nothing is picked. */
  none: string;
  /** How to put them in order. */
  hint: string;
  /** The panel, the grid and one place in it, like they are on the home page. */
  panel: string;
  grid: string;
  place: string;
  /** One of them, with what an admin wants to know. */
  item: (row: T, index: number, shown: T[]) => ReactNode;
  itemStyle?: (row: T) => CSSProperties;
  /** A place nobody has. `open`: you can put something there. */
  free: (open: boolean) => ReactNode;
  list: {
    title: string;
    path: string;
    search: string;
    filters?: TableFilter[];
    empty: { title: string; text: string };
    columns: (picked: T[]) => Column<T>[];
    /** Why this one can't be picked. */
    blocked?: (row: T) => string | undefined;
  };
}

const icons: Record<Mode, LucideIcon> = { auto: TrendingUp, manual: ListOrdered };

function ModePicker({ mode, what, texts, onPick }: { mode: Mode; what: string; texts: Record<Mode, string>; onPick: (mode: Mode) => void }) {
  return (
    <fieldset className="grid gap-5 sm:grid-cols-2">
      <legend className="sr-only">Who chooses the {what}?</legend>
      {(["auto", "manual"] as const).map((value) => {
        const Icon = icons[value];
        return (
          <label key={value} className="relative flex cursor-pointer gap-4 rounded-xl bg-surface p-5 transition-colors sticker hover:bg-[#fff6df] has-checked:bg-[#ffe6ac] has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand">
            <input type="radio" name="mode" checked={mode === value} onChange={() => onPick(value)} className="peer absolute inset-0 cursor-pointer opacity-0" />
            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-outline bg-[#fffaf0] peer-checked:bg-[#ffb640]">
              <Icon className="size-6" strokeWidth={2.4} />
            </span>
            <span className="min-w-0 pr-7">
              <span className="block font-groovy text-2xl leading-tight">{value === "auto" ? "Automatic" : "My own choice"}</span>
              <span className="mt-1 block text-dim">{texts[value]}</span>
            </span>
            <span aria-hidden className="absolute top-4 right-4 grid size-7 scale-0 place-items-center rounded-full bg-char text-[#ffc65c] transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] peer-checked:scale-100">
              <Check className="size-4.5" strokeWidth={3.2} />
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

/** The number of a place, on the picture. */
export const Place = ({ at, className }: { at: number; className?: string }) => (
  <span className={cn("absolute z-10 grid size-8 place-items-center rounded-full border-[2.5px] border-char bg-[#ffc65c] font-groovy text-lg leading-none text-char", className)}>{at + 1}</span>
);

const key = "grid size-9 place-items-center rounded-full border-[2.5px] border-char bg-[#fffaf0] text-char transition hover:bg-[#ffc65c] active:translate-y-0.5 disabled:pointer-events-none disabled:opacity-35";

interface RowProps<T extends Item> extends Pick<ChoiceProps<T>, "grid" | "place" | "item" | "itemStyle" | "free"> {
  shown: T[];
  places: number;
  /** Changes the row. Without it, the row only shows what is there. */
  onChange?: (next: T[]) => void;
}

/** All places, like they will be on the home page. */
function Row<T extends Item>({ shown, places, onChange, grid, place, item, itemStyle, free }: RowProps<T>) {
  const [dragged, setDragged] = useState<string>();
  const move = (from: number, to: number) => {
    const next = [...shown];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange?.(next);
  };
  const loose = onChange && shown.length > 1;
  const blank = free(Boolean(onChange));
  return (
    <ol className={grid}>
      {shown.map((row, index) => (
        <li
          key={row.slug}
          style={itemStyle?.(row)}
          draggable={Boolean(loose)}
          onDragStart={(event) => {
            event.dataTransfer.effectAllowed = "move";
            setDragged(row.slug);
          }}
          onDragOver={(event) => dragged && event.preventDefault()}
          onDragEnter={() => {
            const from = shown.findIndex(({ slug }) => slug === dragged);
            if (from >= 0 && from !== index) move(from, index);
          }}
          onDragEnd={() => setDragged(undefined)}
          className={cn("group flex min-w-0 flex-col items-center text-center", place, loose && "sm:cursor-grab sm:active:cursor-grabbing", dragged === row.slug && "opacity-45")}
        >
          {item(row, index, shown)}
          {onChange && (
            <span className="mt-auto flex gap-2 pt-3">
              <button type="button" className={key} disabled={index === 0} aria-label={`Move ${row.name} forward`} title="Forward" onClick={() => move(index, index - 1)}>
                <ArrowLeft className="size-4.5" strokeWidth={2.6} />
              </button>
              <button type="button" className={key} aria-label={`Take ${row.name} off the home page`} title="Take off" onClick={() => onChange(shown.filter(({ slug }) => slug !== row.slug))}>
                <X className="size-4.5" strokeWidth={2.6} />
              </button>
              <button type="button" className={key} disabled={index === shown.length - 1} aria-label={`Move ${row.name} back`} title="Back" onClick={() => move(index, index + 1)}>
                <ArrowRight className="size-4.5" strokeWidth={2.6} />
              </button>
            </span>
          )}
        </li>
      ))}
      {blank &&
        Array.from({ length: places - shown.length }, (_, i) => (
          <li key={i} aria-hidden className={cn("flex min-w-0 flex-col items-center text-center text-sm text-dim", place, i >= 2 + (shown.length % 2) && "max-sm:hidden")}>
            {blank}
          </li>
        ))}
    </ol>
  );
}

function Editor<T extends Item>({ saved, queryKey, ...props }: ChoiceProps<T> & { saved: Saved<T>; queryKey: string[] }) {
  const { path, what, order, none, hint, panel, list } = props;
  const queries = useQueryClient();
  const [draft, setDraft] = useState<Pick<Saved<T>, "mode" | "picked">>();
  const { mode, picked } = draft ?? saved;
  const manual = mode === "manual";
  const slugs = picked.map(({ slug }) => slug);
  const changed = mode !== saved.mode || (manual && slugs.join() !== saved.picked.map(({ slug }) => slug).join());
  const full = picked.length >= saved.places;
  useUnsaved(changed);
  const publish = useAction("The home page is updated", () => {
    queries.setQueryData(queryKey, { ...saved, mode, picked });
    setDraft(undefined);
    void refreshHome().catch(() => undefined);
  });
  const pick = (next: T[]) => setDraft({ mode: "manual", picked: next });

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-7">
      <ModePicker
        mode={mode}
        what={what}
        texts={{ auto: props.auto, manual: props.manual }}
        // The first time, your own choice starts with whatever is there now.
        onPick={(next) => setDraft({ mode: next, picked: picked.length ? picked : saved.best })}
      />

      <section className={cn("rounded-xl p-5 sticker sm:p-7", panel)}>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="font-groovy text-2xl leading-tight tracking-normal">{changed ? "How it will look" : "On the home page now"}</h2>
          <p className="text-dim" role="status">
            {manual ? `${picked.length} of ${saved.places} places taken` : order}
          </p>
        </div>
        {manual ? <Row {...props} shown={picked} places={saved.places} onChange={pick} /> : <Row {...props} shown={saved.best} places={saved.places} />}
        {manual && picked.length > 1 && <p className="mt-6 text-sm text-dim max-sm:hidden">{hint}</p>}
        {!changed && saved.changedAt && (
          <p className="mt-6 border-t-2 border-dotted border-ink/25 pt-4 text-sm text-dim">
            Last changed by {saved.changedBy} on {formatDate(saved.changedAt)}
          </p>
        )}
      </section>

      {manual && (
        <div>
          <h2 className="mb-4 font-groovy text-2xl leading-tight tracking-normal">{list.title}</h2>
          <DataTable<T>
            path={list.path}
            rowKey={({ slug }) => slug}
            search={list.search}
            filters={list.filters}
            empty={list.empty}
            columns={[
              ...list.columns(picked),
              {
                head: "Actions",
                card: "actions",
                cell: (row) => {
                  const why = full ? "All places are taken" : list.blocked?.(row);
                  const button = slugs.includes(row.slug) ? (
                    <Button size="sm" className="@list:w-28" aria-label={`Take ${row.name} off the home page`} onClick={() => pick(picked.filter(({ slug }) => slug !== row.slug))}>
                      <Check /> Picked
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" className="@list:w-28" disabled={Boolean(why)} title={why} aria-label={`Put ${row.name} on the home page`} onClick={() => pick([...picked, row])}>
                      <Plus /> Pick
                    </Button>
                  );
                  return <RowActions>{button}</RowActions>;
                },
              },
            ]}
          />
        </div>
      )}

      {changed && (
        <div className="night sticky bottom-20 z-20 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-xl bg-stage px-5 py-3.5 motion-safe:animate-[drop-in_260ms_ease-out] sticker lg:bottom-5">
          <p className="font-medium">{manual && !picked.length ? none : "Visitors don't see this yet."}</p>
          <span className="ml-auto flex gap-3">
            <Button variant="ghost" disabled={publish.isPending} onClick={() => setDraft(undefined)}>
              Undo
            </Button>
            <Button disabled={publish.isPending || (manual && !picked.length)} onClick={() => publish.mutate({ path, body: manual ? { mode, slugs } : { mode } })}>
              {publish.isPending && <Loader2 className="animate-spin" />} Publish
            </Button>
          </span>
        </div>
      )}
    </div>
  );
}

export function Choice<T extends Item>(props: ChoiceProps<T>) {
  const queryKey = ["list", props.path];
  const query = useQuery({ queryKey, queryFn: ({ signal }) => api<{ data: Saved<T> }>(props.path, { signal }).then(({ data }) => data) });
  return <Async query={query}>{(saved) => <Editor {...props} saved={saved} queryKey={queryKey} />}</Async>;
}
