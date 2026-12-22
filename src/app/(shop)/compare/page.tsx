import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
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
  { name: "Price", show: (p) => <Price price={p.price} className="text-xl" /> },
  { name: "Category", show: (p) => p.category.name },
  { name: "Rating", show: (p) => <Rating {...p.rating} className="text-base" /> },
  { name: "Sold", show: (p) => p.totalSales },
  { name: "File type", show: (p) => p.file.type },
  { name: "File size", show: (p) => formatSize(p.file.size) },
  { name: "Works with", show: (p) => p.software.join(", ") || "Any app" },
  { name: "Last updated", show: (p) => formatDate(p.updatedAt) },
  { name: "Seller", show: (p) => <Link href={`/sellers/${p.seller.slug}`} className="underline underline-offset-4">{p.seller.name}</Link> },
  { name: "Good for", show: (p) => p.tags.slice(0, 4).join(", ") },
];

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
      <section className="bg-stage py-10 sm:py-14">
        <div className={container}>
          <h1 className="text-4xl leading-[1.05] font-extrabold sm:text-6xl">Side by side</h1>
          <p className="mt-4 max-w-xl text-lg">Compare up to three products before you decide.</p>
        </div>
      </section>
      <section className={cn(container, "py-12")}>
        {products.length ? (
          <div className="overflow-x-auto pb-3">
            <table className="w-full min-w-[42rem] table-fixed text-left">
              <thead>
                <tr>
                  <td className="w-32 sm:w-44" />
                  {products.map((product) => (
                    <th key={product.id} scope="col" className="px-3 pb-5 align-bottom font-normal">
                      <div style={huedStyle(product.hue)} className="hued relative overflow-hidden rounded-lg shadow-[0_5px_0_var(--stage-deep)]">
                        <Image src={product.thumbnail} alt="" width={420} height={315} className="aspect-[4/3] w-full object-cover" />
                      </div>
                      <Link href={`/products/${product.slug}`} className="mt-5 block font-display text-xl font-bold underline-offset-4 hover:underline">
                        {product.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ name, show }) => (
                  <tr key={name} className="border-t border-line">
                    <th scope="row" className="py-4 pr-3 align-top font-normal text-dim">
                      {name}
                    </th>
                    {products.map((product) => (
                      <td key={product.id} className="px-3 py-4 align-top font-medium">
                        {show(product)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <td />
                  {products.map((product) => (
                    <td key={product.id} className="px-3 pt-5">
                      <div className="flex items-center gap-2">
                        <Button asChild size="sm">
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
