"use client";

import { useQuery } from "@tanstack/react-query";
import { Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FoldWithParcel } from "@/components/art/office";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { formatDate, formatSize, plural } from "@/lib/format";
import type { Download } from "@/lib/types";
import { DownloadButton } from "../download-button";
import { Async, PageHeader } from "../parts";
import { ShelfBox } from "../shelf-box";

export function useDownloads() {
  const { user } = useUser();
  return useQuery({
    queryKey: ["downloads", user?.id],
    enabled: Boolean(user),
    queryFn: ({ signal }) => api<{ data: Download[] }>("/downloads", { signal }).then(({ data }) => data),
  });
}

const shelves = [
  { name: "Everything", fits: () => true },
  { name: "New version", fits: (item: Download) => item.hasUpdate },
  { name: "Not downloaded yet", fits: (item: Download) => !item.downloadCount },
];

function Library({ items }: { items: Download[] }) {
  const [words, setWords] = useState("");
  const [shelf, setShelf] = useState(0);
  const wanted = words.trim().toLowerCase();
  const shown = items.filter((item) => shelves[shelf]!.fits(item) && `${item.name} ${item.sellerName}`.toLowerCase().includes(wanted));
  return (
    <>
      <div className="mb-7 flex flex-wrap items-center gap-3">
        <label className="relative w-full sm:w-80">
          <span className="sr-only">Search your downloads</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-dim" aria-hidden />
          <Input type="search" value={words} maxLength={80} onChange={(event) => setWords(event.target.value)} placeholder="Search your downloads" className="rounded-full border-[2.5px] bg-[#fffaf0] pr-3 pl-11" />
        </label>
        <div role="group" aria-label="Show" className="flex flex-wrap gap-1.5">
          {shelves.map(({ name, fits }, index) => {
            const count = items.filter(fits).length;
            return (
              <button
                key={name}
                type="button"
                disabled={!count}
                aria-pressed={shelf === index}
                onClick={() => setShelf(index)}
                className="h-10 rounded-full border-[2.5px] border-transparent px-3 text-[0.95rem] font-semibold transition-colors hover:bg-ink/8 disabled:opacity-50 max-sm:disabled:hidden aria-pressed:border-outline aria-pressed:bg-pop aria-pressed:text-char"
              >
                {name} <span className="font-medium tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>
      {shown.length ? (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))] sm:gap-x-6 sm:gap-y-8">
          {shown.map((item, index) => (
            <li key={item.orderId + item.productId}>
              <ShelfBox
                thumbnail={item.thumbnail}
                hue={item.hue}
                eager={index < 4}
                sticker={
                  item.hasUpdate && (
                    <span className="absolute -top-2.5 -right-2 flex rotate-6 items-center gap-1 rounded-full border-[2.5px] border-char bg-[#ffd45e] px-2 py-0.5 text-xs font-bold sm:-right-3 sm:px-2.5 sm:text-sm">
                      <Sparkles aria-hidden className="size-3.5" /> New version
                    </span>
                  )
                }
              >
                <div className="flex flex-1 flex-col px-3 pt-3 pb-3 sm:px-4 sm:pt-3.5 sm:pb-3.5">
                  <h2 className="line-clamp-3 leading-tight sm:text-lg font-bold tracking-normal">
                    {item.onSale ? (
                      <Link href={`/products/${item.slug}`} className="underline-offset-4 hover:underline">
                        {item.name}
                      </Link>
                    ) : (
                      item.name
                    )}
                  </h2>
                  <p className="mt-1 truncate text-sm text-dim">by {item.sellerName}</p>
                  {item.hasUpdate && item.update && (
                    <p className="mt-2.5 rounded-md bg-warning-soft px-2.5 py-2 text-sm text-warning max-sm:-mx-1 max-sm:leading-snug sm:px-3">
                      <strong>Version {item.update.version}:</strong> {item.update.note}
                    </p>
                  )}
                  <p className="mt-auto pt-3 text-sm text-dim">
                    Bought {formatDate(item.paidAt)}
                    <br />
                    {[item.file.type, item.file.size && formatSize(item.file.size), item.downloadCount ? `downloaded ${plural(item.downloadCount, "time")}` : "not downloaded yet"].filter(Boolean).join(", ")}
                  </p>
                </div>
                {item.available ? <DownloadButton front orderId={item.orderId} productId={item.productId} name={item.name} /> : <p className="border-t-[3px] border-char px-4 py-2.5 text-center text-sm font-medium text-danger">File no longer available</p>}
              </ShelfBox>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState className="bg-surface" title="Nothing matches" text="Try a shorter search, or look at everything.">
          <Button variant="outline" onClick={() => (setWords(""), setShelf(0))}>
            Show everything
          </Button>
        </EmptyState>
      )}
    </>
  );
}

export function Downloads() {
  const downloads = useDownloads();
  return (
    <>
      <PageHeader art={<FoldWithParcel />} title="Downloads" text="Your files stay here for good. Each download link is private and works for one minute." />
      <Async query={downloads}>
        {(items) =>
          items.length ? (
            <Library items={items} />
          ) : (
            <EmptyState className="bg-surface" title="Nothing to download yet" text="Files appear here as soon as a payment is confirmed.">
              <Button asChild>
                <Link href="/explore">Explore products</Link>
              </Button>
            </EmptyState>
          )
        }
      </Async>
    </>
  );
}
