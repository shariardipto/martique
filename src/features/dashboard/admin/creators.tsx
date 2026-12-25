"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, ListOrdered, Loader2, Plus, TrendingUp, X, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BubbleRing, CreatorFace } from "@/components/art/creators";
import { BitBlows } from "@/components/art/office";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { facesOf } from "@/features/sellers/looks";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
import { api } from "@/lib/api";
import { formatDate, plural } from "@/lib/format";
import type { Store } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAction } from "../actions";
import { DataTable } from "../data-table";
import { Async, PageHeader } from "../parts";
import { useUnsaved } from "../use-unsaved";
import { refreshHome } from "./refresh-home";

type Creator = Pick<Store, "name" | "slug" | "image" | "verified" | "productCount" | "totalSales" | "rating" | "ratingCount">;
type Mode = "auto" | "manual";
interface Choice {
  mode: Mode;
  picked: Creator[];
  /** Who is there when nobody picks. */
  best: Creator[];
  places: number;
  changedBy: string | null;
  changedAt: string | null;
}

const modes: { value: Mode; icon: LucideIcon; title: string; text: string }[] = [
  { value: "auto", icon: TrendingUp, title: "Automatic", text: "The four best sellers with something on sale. It changes by itself when sales change." },
  { value: "manual", icon: ListOrdered, title: "My own choice", text: "You pick up to eight shops and put them in order. They stay until you change them." },
];

const queryKey = ["list", "creator-choice"];

const Face = ({ creator, face, className }: { creator: Creator; face: number; className?: string }) => (
  <Avatar className={cn("overflow-hidden", className)}>
    {creator.image && <AvatarImage src={creator.image} alt="" className="object-cover" />}
    <AvatarFallback>
      <CreatorFace look={face} className="size-full" />
    </AvatarFallback>
  </Avatar>
);

function ModePicker({ mode, onPick }: { mode: Mode; onPick: (mode: Mode) => void }) {
  return (
    <fieldset className="grid gap-5 sm:grid-cols-2">
      <legend className="sr-only">Who chooses the creators?</legend>
      {modes.map(({ value, icon: Icon, title, text }) => (
        <label key={value} className="relative flex cursor-pointer gap-4 rounded-xl bg-surface p-5 transition-colors sticker hover:bg-[#fff6df] has-checked:bg-[#ffe6ac] has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand">
          <input type="radio" name="mode" checked={mode === value} onChange={() => onPick(value)} className="peer absolute inset-0 cursor-pointer opacity-0" />
          <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-outline bg-[#fffaf0] peer-checked:bg-[#ffb640]">
            <Icon className="size-6" strokeWidth={2.4} />
          </span>
          <span className="min-w-0 pr-7">
            <span className="block font-groovy text-2xl leading-tight">{title}</span>
            <span className="mt-1 block text-dim">{text}</span>
          </span>
          <span aria-hidden className="absolute top-4 right-4 grid size-7 scale-0 place-items-center rounded-full bg-char text-[#ffc65c] transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] peer-checked:scale-100">
            <Check className="size-4.5" strokeWidth={3.2} />
          </span>
        </label>
      ))}
    </fieldset>
  );
}

const key = "grid size-9 place-items-center rounded-full border-[2.5px] border-char bg-[#fffaf0] text-char transition hover:bg-[#ffc65c] active:translate-y-0.5 disabled:pointer-events-none disabled:opacity-35";

interface StageProps {
  shown: Creator[];
  places: number;
  /** Changes the row. Without it, the row only shows who is there. */
  onChange?: (next: Creator[]) => void;
}

/** The row of bubbles, like it will be on the home page. */
function Bubbles({ shown, places, onChange }: StageProps) {
  const [dragged, setDragged] = useState<string>();
  const faceOf = facesOf(shown);
  const move = (from: number, to: number) => {
    const next = [...shown];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange?.(next);
  };
  return (
    <ol className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-4">
      {shown.map((creator, index) => (
        <li
          key={creator.slug}
          draggable={Boolean(onChange) && shown.length > 1}
          onDragStart={(event) => {
            event.dataTransfer.effectAllowed = "move";
            setDragged(creator.slug);
          }}
          onDragOver={(event) => dragged && event.preventDefault()}
          onDragEnter={() => {
            const from = shown.findIndex(({ slug }) => slug === dragged);
            if (from >= 0 && from !== index) move(from, index);
          }}
          onDragEnd={() => setDragged(undefined)}
          className={cn("group flex min-w-0 flex-col items-center text-center", onChange && shown.length > 1 && "sm:cursor-grab sm:active:cursor-grabbing", dragged === creator.slug && "opacity-45")}
        >
          <span className={cn("relative block size-32 xl:size-36", !creator.productCount && "opacity-50 grayscale")}>
            <Face creator={creator} face={faceOf(creator.slug)} className="roll absolute inset-[17%] size-[66%] [--roll:10deg]" />
            <BubbleRing look={index} className="roll [--roll:-20deg]" />
            <span className="absolute top-1 left-1 grid size-8 place-items-center rounded-full border-[2.5px] border-char bg-[#ffc65c] font-groovy text-lg leading-none text-char">{index + 1}</span>
          </span>
          <span className="mt-1 w-full px-1 leading-tight font-semibold wrap-anywhere">
            {creator.name}
            {creator.verified && <VerifiedBadge className="ml-1.5 inline-flex align-[-0.2em]" />}
          </span>
          <span className="mt-1 text-sm text-dim">{creator.productCount ? `${plural(creator.productCount, "product")}, ${plural(creator.totalSales, "sale")}` : "Nothing on sale, so not shown"}</span>
          {onChange && (
            <span className="mt-auto flex gap-2 pt-3">
              <button type="button" className={key} disabled={index === 0} aria-label={`Move ${creator.name} forward`} title="Forward" onClick={() => move(index, index - 1)}>
                <ArrowLeft className="size-4.5" strokeWidth={2.6} />
              </button>
              <button type="button" className={key} aria-label={`Take ${creator.name} off the home page`} title="Take off" onClick={() => onChange(shown.filter(({ slug }) => slug !== creator.slug))}>
                <X className="size-4.5" strokeWidth={2.6} />
              </button>
              <button type="button" className={key} disabled={index === shown.length - 1} aria-label={`Move ${creator.name} back`} title="Back" onClick={() => move(index, index + 1)}>
                <ArrowRight className="size-4.5" strokeWidth={2.6} />
              </button>
            </span>
          )}
        </li>
      ))}
      {onChange &&
        Array.from({ length: places - shown.length }, (_, i) => (
          <li key={i} aria-hidden className="flex flex-col items-center text-center text-sm text-dim max-sm:nth-[n+7]:hidden">
            <span className="grid size-32 place-items-center xl:size-36">
              <span className="grid size-[72%] place-items-center rounded-full border-[3px] border-dashed border-ink/30">
                <Plus className="size-7 opacity-60" />
              </span>
            </span>
            <span className="mt-1">Free place</span>
          </li>
        ))}
    </ol>
  );
}

function Editor({ saved }: { saved: Choice }) {
  const queries = useQueryClient();
  const [draft, setDraft] = useState<Pick<Choice, "mode" | "picked">>();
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
  const pick = (next: Creator[]) => setDraft({ mode: "manual", picked: next });
  const faceOf = facesOf(picked);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-7">
      <ModePicker
        mode={mode}
        // The first time, your own choice starts with whoever is there now.
        onPick={(next) => setDraft({ mode: next, picked: picked.length ? picked : saved.best })}
      />

      <section className="night rounded-xl bg-stage p-5 sticker sm:p-7">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="font-groovy text-2xl leading-tight tracking-normal">{changed ? "How it will look" : "On the home page now"}</h2>
          <p className="text-dim" role="status">
            {manual ? `${picked.length} of ${saved.places} places taken` : "Best sellers first"}
          </p>
        </div>
        {manual ? <Bubbles shown={picked} places={saved.places} onChange={pick} /> : <Bubbles shown={saved.best} places={saved.places} />}
        {manual && picked.length > 1 && <p className="mt-6 text-sm text-dim max-sm:hidden">Drag a bubble to another place, or use the arrows below it.</p>}
        {!changed && saved.changedAt && (
          <p className="mt-6 border-t-2 border-dotted border-ink/25 pt-4 text-sm text-dim">
            Last changed by {saved.changedBy} on {formatDate(saved.changedAt)}
          </p>
        )}
      </section>

      {manual && (
        <div>
          <h2 className="mb-4 font-groovy text-2xl leading-tight tracking-normal">Shops to pick from</h2>
          <DataTable<Creator>
            path="/admin/creators"
            rowKey={(row) => row.slug}
            search="Name of the shop"
            empty={{ title: "No shops yet", text: "Approve a seller first. Then you can put them on the home page." }}
            columns={[
              {
                head: "Shop",
                wide: "plain",
                cell: (row) => (
                  <span className="flex min-w-0 items-center gap-3">
                    <Face creator={row} face={faceOf(row.slug)} className="size-11 border-[2.5px] border-outline after:hidden" />
                    <Link href={`/sellers/${row.slug}`} target="_blank" className="min-w-0 font-semibold wrap-anywhere underline-offset-4 hover:underline">
                      {row.name}
                    </Link>
                    {row.verified && <VerifiedBadge className="shrink-0" />}
                  </span>
                ),
              },
              { head: "Products", cell: (row) => row.productCount || <span className="text-dim">None on sale</span> },
              { head: "Sales", cell: (row) => row.totalSales },
              { head: "Rating", cell: (row) => (row.ratingCount ? `${row.rating.toFixed(1)} of 5 (${row.ratingCount})` : "None yet") },
              {
                head: "Actions",
                wide: "actions",
                cell: (row) =>
                  slugs.includes(row.slug) ? (
                    <Button size="sm" className="w-28" aria-label={`Take ${row.name} off the home page`} onClick={() => pick(picked.filter(({ slug }) => slug !== row.slug))}>
                      <Check /> Picked
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-28"
                      disabled={full || !row.productCount}
                      title={full ? "All places are taken" : row.productCount ? undefined : "Nothing on sale yet"}
                      aria-label={`Put ${row.name} on the home page`}
                      onClick={() => pick([...picked, row])}
                    >
                      <Plus /> Pick
                    </Button>
                  ),
              },
            ]}
          />
        </div>
      )}

      {changed && (
        <div className="night sticky bottom-20 z-20 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-xl bg-stage px-5 py-3.5 motion-safe:animate-[drop-in_260ms_ease-out] sticker lg:bottom-5">
          <p className="font-medium">{manual && !picked.length ? "Pick at least one shop." : "Visitors don't see this yet."}</p>
          <span className="ml-auto flex gap-3">
            <Button variant="ghost" disabled={publish.isPending} onClick={() => setDraft(undefined)}>
              Undo
            </Button>
            <Button disabled={publish.isPending || (manual && !picked.length)} onClick={() => publish.mutate({ path: "/admin/creators/choice", body: manual ? { mode, slugs } : { mode } })}>
              {publish.isPending && <Loader2 className="animate-spin" />} Publish
            </Button>
          </span>
        </div>
      )}
    </div>
  );
}

export function FeaturedCreators() {
  const query = useQuery({ queryKey, queryFn: ({ signal }) => api<{ data: Choice }>("/admin/creators/choice", { signal }).then(({ data }) => data) });
  return (
    <>
      <PageHeader
        art={<BitBlows />}
        title="Featured creators"
        text="The bubbles on the home page. Let sales decide, or pick them yourself."
        action={
          <Button asChild variant="outline">
            <Link href="/#creators" target="_blank">
              See it on the home page
            </Link>
          </Button>
        }
      />
      <Async query={query}>{(saved) => <Editor saved={saved} />}</Async>
    </>
  );
}
