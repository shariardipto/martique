import { Check, Download, RefreshCw, Wallet } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";
import { Crate, Valance } from "@/components/art/counter";
import { Edge, SideStars } from "@/components/art/scenery";
import { Burst } from "@/components/art/till";
import type { PriceView } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { container, Section } from "@/components/shared/section";
import { Seen } from "@/components/shared/seen";
import { Button } from "@/components/ui/button";
import { BuyBar } from "@/features/products/buy-bar";
import { Gallery } from "@/features/products/gallery";
import { Maker, MakerWaiting } from "@/features/products/maker";
import { BoxSide, ProductGrid } from "@/features/products/product-card";
import { ProductReviews } from "@/features/products/reviews";
import { Till } from "@/features/products/till";
import { Viewed } from "@/features/products/viewed";
import { ApiError, publicApi } from "@/lib/api";
import { describe } from "@/lib/describe";
import { formatDate, formatSize } from "@/lib/format";
import type { Page, Product, ProductDetail, Review } from "@/lib/types";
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

/** For search engines: the price and the stars under the link. */
const structured = (product: ProductDetail) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: [product.thumbnail, ...product.previews],
    category: product.category.name,
    brand: { "@type": "Brand", name: product.seller.name },
    offers: { "@type": "Offer", price: (product.price.USD.final / 100).toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock" },
    ...(product.rating.count > 0 && { aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating.average, reviewCount: product.rating.count } }),
  }).replace(/</g, "\\u003c");

const saved = ({ list, final }: PriceView["USD"]) => Math.round((1 - final / list) * 100);

/** Stuck on the frame when the price is reduced. */
function Saving({ price }: { price: PriceView }) {
  if (saved(price.USD) < 1 && saved(price.BDT) < 1) return null;
  return (
    <p className="absolute -top-7 -left-7 z-10 grid size-23 -rotate-12 max-[24rem]:size-20 place-items-center text-center leading-none text-char sm:-top-9 sm:-left-10 sm:size-28">
      <Burst className="absolute inset-0 size-full" />
      <span className="relative text-sm font-semibold sm:text-base">
        Save
        <span className="block font-groovy text-2xl sm:text-[1.8rem]">
          <span className="in-bdt">{saved(price.BDT)}%</span>
          <span className="in-usd">{saved(price.USD)}%</span>
        </span>
      </span>
    </p>
  );
}

const promises = [
  [Download, "Instant download"],
  [Wallet, "Pay once"],
  [RefreshCw, "Free updates"],
] as const;

/** The first page of reviews comes with the page, a moment after the rest. If that fails, the browser asks again. */
async function FirstReviews({ product }: { product: ProductDetail }) {
  const first = product.rating.count
    ? await publicApi<Page<Review>>(`/reviews/product/${product.id}?limit=6&page=1`, { revalidate: 0 }).catch(() => undefined)
    : undefined;
  return <ProductReviews product={product} first={first} />;
}

/** A strip that is as wide as the window, behind one or more rows of the grid. */
const wide = "absolute inset-y-0 left-1/2 w-screen -translate-x-1/2";

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { related, ...product } = await getProduct((await params).slug);
  const { text, lists } = describe(product.description);
  const printed = [
    ["File", product.file.type],
    ["Size", formatSize(product.file.size)],
    ["Updated", formatDate(product.updatedAt)],
    ["Works with", product.software.join(", ") || "Any app that opens the file"],
  ];
  const updates = [...product.updates].reverse().slice(0, 4);
  const shelf = `/explore?category=${product.category.slug}`;
  // "Source Code" in the middle of a sentence is "source code", but "UI Kits" is "UI kits".
  const shelfName = product.category.name.replace(/[A-Z](?=[a-z-])/g, (letter) => letter.toLowerCase());

  return (
    <>
      <PageHue hue={product.hue} />
      <Viewed id={product.id} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structured(product) }} />

      {/* The counter of the shop: the open box on the left, the till on the right. On phones the till comes after the counter. */}
      <section className="relative overflow-x-clip">
        <div className={cn(container, "relative grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_24.5rem] lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_28rem]")}>
          <div aria-hidden className="relative col-span-full col-start-1 row-start-1 row-end-4">
            <div className={cn("night bg-stage", wide)}>
              <SideStars />
            </div>
          </div>
          <div aria-hidden className="relative col-span-full col-start-1 row-start-3 h-25">
            <div className={cn("border-t-[3px] border-char bg-[#e9b878]", wide)}>
              <div className="h-4 border-b-[3px] border-char/80 bg-[#f6d6a5]" />
            </div>
          </div>
          <div aria-hidden className="relative col-span-full col-start-1 row-start-4 h-[43px]">
            <div className={wide}>
              <Valance className="border-t-[3px] border-char bg-paper" />
            </div>
          </div>

          <nav aria-label="Breadcrumb" className="night relative col-span-full col-start-1 row-start-1 flex flex-wrap gap-x-2 pt-5 pb-8 sm:pb-10">
            <Link href="/explore" className="underline-offset-4 hover:underline">
              Products
            </Link>
            <span aria-hidden>/</span>
            <Link href={shelf} className="underline-offset-4 hover:underline">
              {product.category.name}
            </Link>
          </nav>

          <Gallery product={product} sticker={<Saving price={product.price} />}>
            {/* Tape */}
            <span aria-hidden className="absolute -top-[3px] left-7 h-5 w-9 border-[3px] border-t-0 border-char bg-[#e3d9c6] sm:left-9" />
            <dl className="flex flex-1 gap-x-5 gap-y-2.5 px-4 pt-7 pb-4 leading-tight max-sm:flex-wrap sm:gap-x-7 sm:px-6">
              {printed.map(([name, value]) => (
                <div key={name} className="shrink-0 last:shrink">
                  <dt className="text-sm text-dim">{name}</dt>
                  <dd className="mt-0.5 font-semibold text-pretty">{value}</dd>
                </div>
              ))}
            </dl>
            <BoxSide product={product} low className="border-char" />
          </Gallery>

          <div className="relative z-10 mx-auto w-full max-w-md pt-7 max-lg:col-start-1 max-lg:row-start-5 lg:col-start-2 lg:row-start-2 lg:-mb-2.5 lg:max-w-none lg:self-end lg:pt-0">
            <Till product={product}>
              <h1 className={cn("wrap-anywhere", product.name.length > 34 ? "text-2xl leading-[1.1]" : "text-[2.1rem] leading-[1.05] sm:text-[2.35rem]")}>{product.name}</h1>
              <p className="mt-2.5 text-[1.05rem] leading-snug">{product.shortDescription}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  by{" "}
                  <Link href={`/sellers/${product.seller.slug}`} className="font-semibold underline underline-offset-4">
                    {product.seller.name}
                  </Link>
                </span>
                <a href="#reviews" className="underline-offset-4 hover:underline">
                  <Rating {...product.rating} />
                </a>
                {product.totalSales > 0 && <span className="text-sm text-dim">{product.totalSales.toLocaleString("en")} sold</span>}
              </div>
            </Till>
          </div>
          <ul className="relative flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.95rem] font-semibold text-char max-lg:col-start-1 max-lg:row-start-6 max-lg:pt-6 lg:col-start-2 lg:row-start-3 lg:flex-nowrap lg:items-center lg:justify-between lg:gap-x-2 lg:pt-6 lg:max-xl:text-sm xl:px-3 xl:text-base">
            {promises.map(([Icon, words]) => (
              <li key={words} className="flex items-center gap-1.5 whitespace-nowrap">
                <Icon aria-hidden className="size-4.5 shrink-0" /> {words}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cn(container, "grid gap-x-16 gap-y-12 pt-14 pb-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:pt-20")}>
        <div className="contents lg:grid lg:content-start lg:gap-y-16">
          <div>
            <h2 className="text-3xl leading-[1.1] font-extrabold sm:text-[2.6rem]">About this product</h2>
            <div className="mt-5 grid max-w-[42rem] gap-4 text-lg">
              {text.map((paragraph) => (
                <p key={paragraph} className="whitespace-pre-line wrap-anywhere">
                  {paragraph}
                </p>
              ))}
            </div>
            {product.tags.length > 0 && (
              <ul aria-label="Tags" className="mt-7 flex flex-wrap gap-2.5">
                {product.tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/explore?q=${encodeURIComponent(tag)}`}
                      className="block rounded-full border-[2.5px] border-outline bg-surface px-4 py-1.5 font-semibold transition-transform hover:-translate-y-0.5 hover:-rotate-2 hover:bg-pop"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="pt-8 max-lg:order-last lg:pt-0">
            <Suspense fallback={<MakerWaiting />}>
              <Maker seller={product.seller} />
            </Suspense>
          </div>
        </div>
        <div className="contents lg:grid lg:content-start lg:gap-y-14">
          {lists.map(({ title, items }, index) => (
            <Seen key={index} className="sticker relative rounded-[1.3rem] bg-surface px-6 pt-9 pb-7 sm:px-8 lg:rotate-[0.8deg]">
              <span aria-hidden className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 border-[3px] border-outline bg-[oklch(0.8_0.145_var(--h))]" />
              {title && <h3 className="text-2xl font-extrabold">{title}</h3>}
              <ul className="mt-4 grid gap-3.5">
                {items.map((item, n) => (
                  <li key={item} className="flex gap-3.5 text-[1.05rem] leading-snug">
                    <span aria-hidden className="relative mt-px size-6 shrink-0 rounded-[0.4rem] border-[2.5px] border-outline bg-[#fffaf0]">
                      <Check
                        strokeWidth={4.5}
                        style={{ transitionDelay: `${n * 160}ms` }}
                        className="absolute -top-2 -left-0.5 size-7 scale-0 -rotate-40 text-brand transition-[scale,rotate] duration-300 ease-[cubic-bezier(0.3,1.9,0.5,1)] on:scale-100 on:rotate-0"
                      />
                    </span>
                    <span className="min-w-0 wrap-anywhere">{item}</span>
                  </li>
                ))}
              </ul>
            </Seen>
          ))}
          {updates.length > 0 && (
            <div>
              <h3 className="text-2xl font-extrabold">What&apos;s changed</h3>
              <ol className="mt-5">
                <li className="relative flex gap-4 pb-6">
                  <span aria-hidden className="absolute top-8 bottom-0 left-7 w-0 -translate-x-1/2 border-l-[3px] border-dashed border-outline" />
                  <span aria-hidden className="relative grid h-9 w-14 shrink-0 place-items-center rounded-full border-[2.5px] border-dashed border-outline bg-paper font-bold">
                    <RefreshCw className="size-4" />
                  </span>
                  <div className="pt-1">
                    <p className="text-[1.05rem] leading-snug">The next version</p>
                    <p className="mt-0.5 text-sm text-dim">Free for everyone who owns it</p>
                  </div>
                </li>
                {updates.map((update, index) => (
                  <li key={update.date + update.version} className="group/version relative flex gap-4 pb-6 last:pb-0">
                    <span aria-hidden className="absolute top-8 bottom-0 left-7 w-[3px] -translate-x-1/2 bg-outline group-last/version:hidden" />
                    <span className={cn("relative grid h-9 w-14 shrink-0 place-items-center rounded-full border-[2.5px] border-outline text-sm font-bold", index ? "bg-surface" : "bg-pop")}>
                      <span className="sr-only">Version </span>
                      {update.version}
                    </span>
                    <div className="pt-1">
                      <p className="text-[1.05rem] leading-snug wrap-anywhere">{update.note}</p>
                      <p className="mt-0.5 text-sm text-dim">{formatDate(update.date)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <section id="reviews" className="relative scroll-mt-10 overflow-x-clip [--band:oklch(0.9_0.07_var(--h))]">
        <Edge under="var(--band)" className="-mb-px lg:h-[8vw]" />
        <div className="bg-(--band) pt-6 pb-8">
          <div className={container}>
            <Suspense fallback={<ProductReviews product={product} />}>
              <FirstReviews product={product} />
            </Suspense>
          </div>
        </div>
        <div className="-mt-px bg-(--band)">
          <Edge under="var(--paper)" flip className="lg:h-[8vw]" />
        </div>
      </section>

      <div id="till-end" />
      {related.length > 0 && (
        <Section title={`More ${shelfName}`} className="pt-12 sm:pt-12">
          <ProductGrid products={related.slice(0, 3)} belts dense>
            <li className={cn(related.length > 2 && "lg:hidden")}>
              <div className="group relative flex h-full flex-col items-center justify-end text-center">
                <p className="text-dim max-sm:text-sm">There&apos;s more</p>
                <Button asChild variant="outline" className="mt-2 mb-4 max-sm:h-10 max-sm:px-4 max-sm:text-sm">
                  <Link href={shelf} className="after:absolute after:inset-0">
                    <span className="sm:hidden">See all</span>
                    <span className="max-sm:hidden">See all {shelfName}</span>
                  </Link>
                </Button>
                <Crate className="-mb-1 w-full max-w-72 origin-bottom px-2 transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-104" />
              </div>
            </li>
          </ProductGrid>
          {related.length > 2 && (
            <p className="mt-12 text-center max-lg:hidden">
              <Button asChild size="lg" variant="outline">
                <Link href={shelf}>See all {shelfName}</Link>
              </Button>
            </p>
          )}
        </Section>
      )}
      <BuyBar product={product} />
    </>
  );
}
