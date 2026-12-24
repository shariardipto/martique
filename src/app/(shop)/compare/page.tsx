import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { FoldSearching } from "@/components/art/people";
import { PageSky } from "@/components/shared/page-sky";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { CompareButton } from "@/features/products/card-actions";
import { huedStyle } from "@/features/products/product-card";
import { publicApi } from "@/lib/api";
import { formatDate, formatSize } from "@/lib/format";
import type { ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Compare products" };

const rows: { name: string; show: (product: ProductDetail) => ReactNode }[] = [
  { name: "Price", show: (p) => <Price price={p.price} className="text-lg max-sm:*:flex-wrap max-sm:*:gap-y-0 sm:text-xl" /> },
  { name: "Category", show: (p) => p.category.name },
  { name: "Rating", show: (p) => <Rating {...p.rating} className="text-[0.95rem] sm:text-base" /> },
  { name: "Sold", show: (p) => p.totalSales },
  { name: "File type", show: (p) => p.file.type },
  { name: "File size", show: (p) => formatSize(p.file.size) },
  { name: "Works with", show: (p) => p.software.join(", ") || "Any app" },
  { name: "Last updated", show: (p) => formatDate(p.updatedAt) },
  { name: "Seller", show: (p) => <Link href={`/sellers/${p.seller.slug}`} className="underline underline-offset-4">{p.seller.name}</Link> },
  { name: "Good for", show: (p) => p.tags.slice(0, 4).join(", ") },
];

const line = "max-sm:grid max-sm:grid-cols-[repeat(var(--count),minmax(0,1fr))] max-sm:gap-x-3.5 max-[22rem]:gap-x-2.5";

export default async function ComparePage({ searchParams }: PageProps<"/compare">) {
  const { items } = await searchParams;
  const slugs = [...new Set(String(items ?? "").split(",").filter(Boolean))].slice(0, 3);
  const found = await Promise.all(
    slugs.map((slug) =>
      publicApi<{ data: ProductDetail }>(`/products/${encodeURIComponent(slug)}`, { revalidate: 0 }).then(
        ({ data }) => data,
        () => null,
      ),
    ),
  );
  const products = found.filter((product) => product !== null);

  return (
    <>
      <PageSky title="Side by side" art={<FoldSearching className="w-full" />}>
        <p className="mt-5 max-w-xl text-lg font-medium">Compare up to three products before you decide.</p>
      </PageSky>
      <section className={cn(container, "pt-6 pb-16")}>
        {products.length ? (
          // On a phone the products stay side by side, and the name of a row goes above it.
          <div className="pb-3 sm:overflow-x-auto">
            <table style={{ "--count": products.length } as CSSProperties} className="w-full table-fixed text-left max-sm:block sm:min-w-[42rem]">
              <thead className="max-sm:block">
                <tr className={line}>
                  <td className="w-44 max-sm:hidden" />
                  {products.map((product) => (
                    <th key={product.id} scope="col" className="pb-5 align-bottom font-normal sm:px-3">
                      <div style={huedStyle(product.hue)} className="hued relative overflow-hidden rounded-md sticker sm:rounded-lg">
                        <Image src={product.thumbnail} alt="" width={420} height={315} className="aspect-[4/3] w-full object-cover" />
                      </div>
                      <Link href={`/products/${product.slug}`} className="mt-4 block font-display leading-tight font-bold underline-offset-4 max-[22rem]:text-[0.85rem] sm:mt-5 sm:text-xl hover:underline">
                        {product.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {rows.map(({ name, show }) => (
                  <tr key={name} className={cn(line, "border-t border-line")}>
                    <th scope="row" className="align-top font-normal text-dim max-sm:col-span-full max-sm:pt-3 max-sm:text-sm sm:py-4 sm:pr-3">
                      {name}
                    </th>
                    {products.map((product) => (
                      <td key={product.id} className="align-top font-medium max-sm:pb-3 max-sm:text-[0.95rem] max-sm:leading-snug max-sm:break-words max-[22rem]:text-[0.8rem] sm:px-3 sm:py-4">
                        {show(product)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className={cn(line, "border-t border-line")}>
                  <td className="max-sm:hidden" />
                  {products.map((product) => (
                    <td key={product.id} className="pt-5 sm:px-3">
                      <div className="flex items-center gap-2 max-sm:flex-col">
                        <Button asChild size="sm" className="max-sm:w-full max-sm:px-1 max-sm:text-[0.8rem] max-[22rem]:text-[0.7rem]">
                          <Link href={`/products/${product.slug}`}>View details</Link>
                        </Button>
                        <CompareButton product={product} />
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="Nothing to compare yet" text="Press the scales on any product to add it here.">
            <Button asChild>
              <Link href="/explore">Explore products</Link>
            </Button>
          </EmptyState>
        )}
      </section>
    </>
  );
}
