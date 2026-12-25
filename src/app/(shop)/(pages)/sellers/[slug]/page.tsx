import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { container, SectionHeading } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/product-card";
import { GuestBook, type GuestPage } from "@/features/sellers/guest-book";
import { Letterbox } from "@/features/sellers/letterbox";
import { facesOf } from "@/features/sellers/looks";
import { Shelves } from "@/features/sellers/shelves";
import { ShopFront } from "@/features/sellers/shop-front";
import { shopHref, shopSorts } from "@/features/sellers/shop-url";
import { Street } from "@/features/sellers/street";
import { ApiError, publicApi, publicList } from "@/lib/api";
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

export default async function SellerPage({ params, searchParams }: PageProps<"/sellers/[slug]">) {
  const [{ slug }, asked] = await Promise.all([params, searchParams]);
  const page = Math.max(1, Math.floor(Number(asked.page)) || 1);
  const sort = shopSorts.find(({ value }) => value === asked.sort)?.value ?? "popular";
  const path = `/products?seller=${encodeURIComponent(slug)}`;
  const [store, featured, nextDoor, best, guests] = await Promise.all([
    getStore(slug),
    publicList<Store>("/sellers/featured"),
    publicList<Store>(`/sellers/${encodeURIComponent(slug)}/neighbours`),
    publicList<Product>(`${path}&sort=popular&limit=6`),
    publicApi<GuestPage>(`/sellers/${encodeURIComponent(slug)}/reviews?limit=3`, { revalidate: 0 }).catch(() => undefined),
  ]);
  const faceOf = facesOf(featured);
  const view = { sort, category: store.kinds?.find((kind) => kind.slug === asked.category)?.slug };
  const products = await publicApi<Page<Product>>(`${path}&sort=${sort}&page=${page}${view.category ? `&category=${view.category}` : ""}`, { revalidate: 0 });
  if (!products.data.length && page > 1) redirect(shopHref(slug, view));

  return (
    <>
      <PageHue hue={store.hue} />
      <ShopFront store={store} look={faceOf(store)} goods={best} />
      <section className={cn(container, "pt-14 pb-16 sm:pt-20 sm:pb-24")}>
        {products.data.length ? (
          <>
            <SectionHeading title="On the shelves" className="mb-7 sm:mb-10" />
            <Shelves store={store} view={view}>
              <ProductGrid products={products.data} shelves eager>
                <Letterbox store={store} shown={products.data.length} />
              </ProductGrid>
              <div className="mt-10">
                <Pagination page={products.meta.page} totalPages={products.meta.totalPages} href={(n) => shopHref(slug, view, n)} />
              </div>
            </Shelves>
          </>
        ) : (
          <EmptyState title="The shelves are still empty" text={`New work from ${store.name} will show up here.`}>
            <Button asChild variant="outline">
              <Link href="/explore">See all products</Link>
            </Button>
          </EmptyState>
        )}
      </section>
      {guests && guests.data.length > 0 && (
        <section className={cn(container, "pb-20 sm:pb-28")}>
          <GuestBook key={slug} slug={slug} first={guests} rating={store.rating} />
        </section>
      )}
      <section className="overflow-x-clip pb-10">
        <div className={container}>
          <SectionHeading title="Next door" className="mb-9 sm:mb-14" />
          <Street stores={nextDoor} lookOf={faceOf} />
        </div>
      </section>
    </>
  );
}
