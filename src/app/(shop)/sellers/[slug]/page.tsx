import { Mail } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { UserAvatar } from "@/components/layout/user-menu";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { container, SectionHeading } from "@/components/shared/section";
import { ProductGrid } from "@/features/products/product-card";
import { VerifiedBadge } from "@/features/sellers/creator-card";
import { ApiError, publicApi } from "@/lib/api";
import { formatDate, plural } from "@/lib/format";
import type { Page, Product, Store } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PageHue } from "@/theme/hue";

const getStore = cache(async (slug: string) => {
  try {
    return (await publicApi<{ data: Store }>(`/sellers/${encodeURIComponent(slug)}`, { revalidate: 0 })).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
});

export async function generateMetadata({ params }: PageProps<"/sellers/[slug]">): Promise<Metadata> {
  const store = await getStore((await params).slug);
  return { title: store.name, description: store.description };
}

const linkNames = { website: "Website", x: "X", dribbble: "Dribbble", github: "GitHub" };

export default async function SellerPage({ params, searchParams }: PageProps<"/sellers/[slug]">) {
  const { slug } = await params;
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const [store, products] = await Promise.all([
    getStore(slug),
    publicApi<Page<Product>>(`/products?seller=${encodeURIComponent(slug)}&sort=popular&page=${page}`, { revalidate: 0 }),
  ]);
  const links = Object.entries(store.links).filter(([, url]) => url) as [keyof typeof linkNames, string][];
  const facts = [
    [plural(store.productCount, "product"), "on sale"],
    [plural(store.totalSales, "sale"), "so far"],
    [store.ratingCount ? `${store.rating.toFixed(1)} of 5` : "No reviews", store.ratingCount ? `from ${plural(store.ratingCount, "review")}` : "yet"],
    [formatDate(store.joinedAt), "joined"],
  ];

  return (
    <>
      <PageHue hue={store.hue} />
      <section className="night sky bg-stage pt-12 pb-14 sm:pt-16">
        <div className={cn(container, "grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end")}>
          <div>
            <UserAvatar name={store.name} image={store.image} className="size-24 border-4 border-surface text-3xl" />
            <h1 className="mt-6 flex items-center gap-3 text-4xl leading-[1.05] font-extrabold sm:text-6xl">
              {store.name}
              {store.verified && <VerifiedBadge className="[&_svg]:size-8" />}
            </h1>
            <p className="mt-4 max-w-2xl text-lg">{store.description}</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
              {store.contactEmail && (
                <li>
                  <a href={`mailto:${store.contactEmail}`} className="inline-flex items-center gap-2 underline underline-offset-4">
                    <Mail className="size-4" /> {store.contactEmail}
                  </a>
                </li>
              )}
              {links.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noreferrer nofollow" className="underline underline-offset-4">
                    {linkNames[name] ?? name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-2 gap-x-6">
            {facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse border-t-2 border-ink py-4">
                <dt>{label}</dt>
                <dd className="font-display text-xl font-extrabold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className={cn(container, "py-16")}>
        <SectionHeading title={`Work by ${store.name}`} />
        {products.data.length ? (
          <>
            <ProductGrid products={products.data} />
            <div className="mt-14">
              <Pagination page={products.meta.page} totalPages={products.meta.totalPages} href={(n) => `/sellers/${slug}?page=${n}`} />
            </div>
          </>
        ) : (
          <EmptyState title="Nothing on sale right now" text="New work from this creator will show up here." />
        )}
      </section>
    </>
  );
}
