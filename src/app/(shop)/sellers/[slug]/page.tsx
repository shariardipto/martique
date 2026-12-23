import { Mail } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { UserAvatar } from "@/components/layout/user-menu";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { container, SectionHeading } from "@/components/shared/section";
import { PageSky } from "@/components/shared/page-sky";
import { ProductGrid } from "@/features/products/product-card";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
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
      <PageSky
        title={
          <span className="flex flex-wrap items-center gap-x-5 gap-y-4">
            <UserAvatar name={store.name} image={store.image} className="size-20 border-[3px] border-cream text-3xl sm:size-28" />
            <span className="flex items-center gap-3">
              {store.name}
              {store.verified && <VerifiedBadge className="[&_svg]:size-8" />}
            </span>
          </span>
        }
      >
        <p className="mt-4 max-w-2xl text-lg font-medium">{store.description}</p>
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
        <dl className="mt-8 flex max-w-2xl flex-wrap gap-x-10 gap-y-4">
          {facts.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt>{label}</dt>
              <dd className="text-3xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </PageSky>
      <section className={cn(container, "pt-8 pb-20")}>
        <SectionHeading title={`Work by ${store.name}`} />
        {products.data.length ? (
          <>
            <ProductGrid products={products.data} belts />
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
