"use client";

import Image from "next/image";
import { Price } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate, formatSize } from "@/lib/format";
import type { StaffProduct } from "@/lib/types";
import { Panel } from "./parts";

export const productStatuses = {
  name: "status",
  label: "Status",
  all: "Any status",
  options: [
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
    { value: "archived", label: "Archived" },
  ],
};

export function ProductCell({ product, note }: { product: Pick<StaffProduct, "name" | "thumbnail">; note?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-3 md:min-w-56">
      <Image src={product.thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-16 shrink-0 rounded-sm object-cover" />
      <div className="min-w-0">
        <p className="line-clamp-2 font-semibold">{product.name}</p>
        {note && <p className="text-sm text-dim">{note}</p>}
      </div>
    </div>
  );
}

/** Everything about a product, for its seller and for admins. */
export function ProductSummary({ product }: { product: StaffProduct }) {
  const facts = [
    ["Seller", product.seller.name],
    ["Category", product.category.name],
    ["File", `${product.fileName} (${product.file.type}, ${formatSize(product.file.size)})`],
    ["Works with", product.software.join(", ") || "Not given"],
    ["Tags", product.tags.join(", ")],
    ["Sales", String(product.totalSales)],
    ["Rating", product.rating.count ? `${product.rating.average} from ${product.rating.count}` : "No reviews yet"],
    ["Added", formatDate(product.createdAt)],
    ["Last changed", formatDate(product.updatedAt)],
  ];
  return (
    <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
      <Panel>
        <div className="grid grid-cols-3 gap-3">
          {[product.thumbnail, ...product.previews].map((src, index) => (
            <div key={src} className={index ? "relative aspect-[4/3]" : "relative col-span-3 aspect-[4/3]"}>
              <Image src={src} alt="" fill sizes="(min-width: 1280px) 700px, 95vw" className="rounded-md object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-6 text-lg font-semibold">{product.shortDescription}</p>
        <p className="mt-3 whitespace-pre-line">{product.description}</p>
        {product.demoUrl && (
          <a href={product.demoUrl} target="_blank" rel="noreferrer nofollow" className="mt-4 inline-block font-semibold underline underline-offset-4">
            Live demo
          </a>
        )}
      </Panel>
      <Panel>
        <div className="mb-4 flex items-center justify-between gap-4">
          <Price price={product.price} className="text-2xl" />
          <StatusBadge status={product.status} />
        </div>
        {product.rejectionReason && (
          <p className="mb-4 rounded-md bg-danger-soft px-4 py-3 text-danger">
            <strong>Why it was rejected:</strong> {product.rejectionReason}
          </p>
        )}
        <dl>
          {facts.map(([name, value]) => (
            <div key={name} className="flex justify-between gap-6 border-t border-line py-2.5">
              <dt className="shrink-0 text-dim">{name}</dt>
              <dd className="min-w-0 text-right font-medium break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
    </div>
  );
}
