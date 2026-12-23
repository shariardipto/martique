import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { container, Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { BuyButtons } from "@/features/products/buy-buttons";
import { Gallery } from "@/features/products/gallery";
import { SAND } from "@/components/art/kit";
import { Edge, SideStars } from "@/components/art/scenery";
import { ProductGrid } from "@/features/products/product-card";
import { ProductReviews } from "@/features/products/reviews";
import { Viewed } from "@/features/products/viewed";
import { ApiError, publicApi } from "@/lib/api";
import { formatDate, formatSize } from "@/lib/format";
import type { Product, ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PageHue } from "@/theme/hue";

const getProduct = cache(async (slug: string) => {
  try {
    const path = `/products/${encodeURIComponent(slug)}`;
    return (await publicApi<{ data: ProductDetail & { related: Product[] } }>(path, { revalidate: 0 })).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
});

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: { title: product.name, description: product.shortDescription, images: [product.thumbnail] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { related, ...product } = await getProduct((await params).slug);
  const facts = [
    ["File type", product.file.type],
    ["File size", formatSize(product.file.size)],
    ["Works with", product.software.join(", ") || "Any app that opens the file"],
    ["Last updated", formatDate(product.updatedAt)],
    ["Added", formatDate(product.createdAt)],
    ["Sold", product.totalSales.toLocaleString("en")],
  ];

  return (
    <>
      <PageHue hue={product.hue} />
      <Viewed id={product.id} />
      <section className="night relative overflow-x-clip bg-stage pt-6">
        <SideStars />
        <div className={cn(container, "relative")}>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-x-2">
            <Link href="/explore" className="underline-offset-4 hover:underline">
              Explore
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/explore?category=${product.category.slug}`} className="underline-offset-4 hover:underline">
              {product.category.name}
            </Link>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(21rem,1fr)]">
            <Gallery product={product} />
            <div className="day sticker rounded-xl bg-surface p-6 sm:p-8 lg:sticky lg:top-24">
              <h1 className="text-3xl leading-[1.08] font-extrabold sm:text-4xl">{product.name}</h1>
              <p className="mt-3 text-lg">{product.shortDescription}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span>
                  by{" "}
                  <Link href={`/sellers/${product.seller.slug}`} className="font-semibold underline underline-offset-4">
                    {product.seller.name}
                  </Link>
                </span>
                <Rating {...product.rating} />
              </div>
              <Price price={product.price} className="mt-6 mb-6 block text-4xl" />
              <BuyButtons product={product} />
              {product.demoUrl && (
                <Button asChild variant="link" className="mt-3 w-full">
                  <a href={product.demoUrl} target="_blank" rel="noreferrer">
                    See a live demo <ExternalLink />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
        <Edge under={SAND} className="mt-4 -mb-px lg:h-[8vw]" />
      </section>

      <section className={cn(container, "grid gap-12 pt-8 pb-16 lg:grid-cols-[minmax(0,1.65fr)_minmax(21rem,1fr)]")}>
        <div>
          <h2 className="text-3xl leading-[1.1] font-extrabold sm:text-[2.6rem]">About this product</h2>
          <p className="mt-5 max-w-[42rem] text-lg whitespace-pre-line">{product.description}</p>
          <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <li key={tag}>
                <Link href={`/explore?q=${encodeURIComponent(tag)}`} className="block rounded-md bg-soft px-3 py-1.5 transition-colors hover:bg-ink hover:text-surface">
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-10">
          <dl className="border-t-4 border-ink">
            {facts.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-6 border-b border-line py-3">
                <dt className="text-dim">{name}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h3 className="text-xl font-extrabold">What&apos;s changed</h3>
            <ol className="mt-3 grid gap-3">
              {[...product.updates].reverse().slice(0, 4).map((update) => (
                <li key={update.date + update.version}>
                  <p className="font-semibold">
                    Version {update.version} <span className="font-normal text-dim">{formatDate(update.date)}</span>
                  </p>
                  <p>{update.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={cn(container, "pb-16 sm:pb-24")}>
        <ProductReviews product={product} />
      </section>
      {related.length > 0 && (
        <Section title={`More ${product.category.name.toLowerCase()}`}>
          <ProductGrid products={related.slice(0, 3)} belts />
        </Section>
      )}
    </>
  );
}
