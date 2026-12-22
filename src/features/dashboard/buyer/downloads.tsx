"use client";

import { useQuery } from "@tanstack/react-query";
import { BellRing } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { formatDate, formatSize, plural } from "@/lib/format";
import type { Download } from "@/lib/types";
import { DownloadButton } from "../download-button";
import { Async, PageHeader } from "../parts";

export function Downloads() {
  const { user } = useUser();
  const downloads = useQuery({
    queryKey: ["downloads", user?.id],
    enabled: Boolean(user),
    queryFn: ({ signal }) => api<{ data: Download[] }>("/downloads", { signal }).then(({ data }) => data),
  });
  const updated = downloads.data?.filter((item) => item.hasUpdate).length ?? 0;
  return (
    <>
      <PageHeader title="Downloads" text="Your files stay here for good. Each download link is private and works for one minute." />
      {updated > 0 && (
        <p role="status" className="mb-6 flex items-center gap-3 rounded-lg bg-ink px-5 py-4 text-surface">
          <BellRing className="size-5 shrink-0" aria-hidden />
          {plural(updated, "product")} you own {updated === 1 ? "has" : "have"} a newer version.
        </p>
      )}
      <Async query={downloads}>
        {(items) =>
          items.length ? (
            <ul className="grid gap-5 lg:grid-cols-2">
              {items.map((item) => (
                <li key={item.orderId + item.productId} className="flex flex-col gap-4 rounded-xl bg-surface p-4 shadow-[0_0_0_1px_var(--line)] sm:flex-row sm:p-5">
                  <Image src={item.thumbnail} alt="" width={280} height={210} className="aspect-[4/3] w-full rounded-md object-cover sm:w-40 sm:self-start" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h2 className="truncate text-lg font-bold">
                      {item.onSale ? (
                        <Link href={`/products/${item.slug}`} className="underline-offset-4 hover:underline">
                          {item.name}
                        </Link>
                      ) : (
                        item.name
                      )}
                    </h2>
                    <p className="text-sm text-dim">
                      by {item.sellerName}, bought {formatDate(item.paidAt)}
                    </p>
                    {item.hasUpdate && item.update && (
                      <p className="mt-3 rounded-md bg-warning-soft px-3 py-2 text-[0.95rem] text-warning">
                        <strong>Version {item.update.version}:</strong> {item.update.note}
                      </p>
                    )}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <span className="text-sm text-dim">
                        {item.file.type && `${item.file.type}, `}
                        {item.file.size && `${formatSize(item.file.size)}, `}
                        {item.downloadCount ? `downloaded ${plural(item.downloadCount, "time")}` : "not downloaded yet"}
                      </span>
                      {item.available ? <DownloadButton orderId={item.orderId} productId={item.productId} name={item.name} /> : <span className="text-sm text-danger">File no longer available</span>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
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
