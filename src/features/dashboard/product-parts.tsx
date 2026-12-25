"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Price } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate, formatSize } from "@/lib/format";
import type { StaffProduct } from "@/lib/types";
import { Facts, Panel } from "./parts";

export const productStatuses = {
  name: "status",
  label: "Status",
  all: "All",
  options: [
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
    { value: "archived", label: "Archived" },
  ],
};

/** In a table the old price is below the new one. */
export const stacked = "*:@list:flex-col *:@list:gap-0";

export const Thumbnail = ({ src }: { src: string }) => (
  <Image src={src} alt="" width={96} height={72} className="aspect-[4/3] w-18 shrink-0 rounded-md border-[2.5px] border-outline object-cover" />
);

export function ProductCell({ product, note, href }: { product: Pick<StaffProduct, "name" | "thumbnail">; note?: string; href?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-3.5 @list:min-w-48">
      <Thumbnail src={product.thumbnail} />
      <div className="min-w-0">
        <p className="brush-room line-clamp-2 leading-snug font-semibold">
          {href ? (
            <Link href={href} className="brush-hover">
              {product.name}
            </Link>
          ) : (
            product.name
          )}
        </p>
        {note && <p className="text-sm text-dim">{note}</p>}
      </div>
    </div>
  );
}

/** One big picture, and all of them small below it. */
function Pictures({ all }: { all: string[] }) {
  const [shown, setShown] = useState(all[0]!);
  const now = all.includes(shown) ? shown : all[0]!;
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border-[3px] border-outline bg-soft">
        <Image src={now} alt="" fill priority sizes="(min-width: 1280px) 640px, 92vw" className="object-cover" />
      </div>
      {all.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {all.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                aria-label={`Picture ${index + 1}`}
                aria-pressed={src === now}
                onClick={() => setShown(src)}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-md border-[2.5px] border-outline/30 transition-colors hover:border-outline aria-pressed:border-outline aria-pressed:shadow-[0_0_0_3px_var(--pop)]"
              >
                <Image src={src} alt="" fill sizes="140px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Everything about a product, for its seller and for admins. */
export function ProductSummary({ product }: { product: StaffProduct }) {
  return (
    <div className="grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]">
      <Panel>
        <Pictures key={product.id} all={[...new Set([product.thumbnail, ...product.previews])]} />
        <p className="mt-6 text-lg leading-snug font-semibold">{product.shortDescription}</p>
        <p className="mt-3 whitespace-pre-line">{product.description}</p>
        {product.demoUrl && (
          <a href={product.demoUrl} target="_blank" rel="noreferrer nofollow" className="mt-4 inline-block font-semibold brush">
            Live demo
          </a>
        )}
      </Panel>
      <Panel className="xl:sticky xl:top-22 max-xl:-order-1">
        <div className="mb-4 flex items-center justify-between gap-4">
          <Price price={product.price} className="text-3xl" />
          <StatusBadge status={product.status} />
        </div>
        {product.rejectionReason && (
          <p className="mb-4 rounded-md bg-danger-soft px-4 py-3 text-danger">
            <strong>Why it was rejected:</strong> {product.rejectionReason}
          </p>
        )}
        <Facts
          list={[
            ["Seller", product.seller.name],
            ["Category", product.category.name],
            ["File", `${product.fileName} (${product.file.type}, ${formatSize(product.file.size)})`],
            ["Works with", product.software.join(", ") || "Not given"],
            ["Tags", product.tags.join(", ")],
            ["Sales", product.totalSales],
            ["Rating", product.rating.count ? `${product.rating.average} from ${product.rating.count}` : "No reviews yet"],
            ["Added", formatDate(product.createdAt)],
            ["Last changed", formatDate(product.updatedAt)],
          ]}
        />
      </Panel>
    </div>
  );
}
