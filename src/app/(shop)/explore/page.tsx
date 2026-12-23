import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { exploreHref, readFilters, toQuery } from "@/features/explore/explore-url";
import { CategoryTabs, FilterBar, SearchBar } from "@/features/explore/filter-bar";
import { FoldSearching } from "@/components/art/people";
import { ProductArt } from "@/components/art/objects";
import { PageSky } from "@/components/shared/page-sky";
import { ProductGrid } from "@/features/products/product-card";
import { publicApi, publicList } from "@/lib/api";
import { plural } from "@/lib/format";
import type { Category, Page, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BRAND_HUE, PageHue } from "@/theme/hue";

export const metadata: Metadata = {
  title: "Explore products",
  description: "Search and filter website templates, UI kits, source code, graphics, illustrations, e-books and slides.",
};

export default async function ExplorePage({ searchParams }: PageProps<"/explore">) {
  const filters = readFilters(await searchParams);
  const region = (await cookies()).get("region")?.value;
  const [categories, { data: products, meta }] = await Promise.all([
    publicList<Category>("/categories"),
    publicApi<Page<Product>>(`/products?${toQuery(filters)}`, { revalidate: 0, region }),
  ]);
  const category = categories.find(({ slug }) => slug === filters.category);

  return (
    <>
      <PageHue hue={category?.hue ?? BRAND_HUE} />
      <PageSky title={category?.name ?? "Explore products"} art={category ? <ProductArt kind={category.object} className="mb-6 w-full" /> : <FoldSearching className="w-full" />}>
        <p className="mt-5 mb-8 max-w-xl text-lg font-medium">
          {category?.description ?? "Everything on the shelves, from creators we've checked by hand."}
        </p>
        <SearchBar filters={filters} />
        <p className="mt-5">
          Can&apos;t find the right word?{" "}
          <Link href="/finder" className="font-semibold underline underline-offset-4">
            Describe it to the assistant
          </Link>
        </p>
      </PageSky>
      <section className={cn(container, "pt-6 pb-16")}>
        <div className="mb-8">
          <CategoryTabs filters={filters} categories={categories} />
        </div>
        <FilterBar filters={filters} />
        <h2 className="font-sans tracking-normal mt-8 mb-5 text-dim" aria-live="polite">
          {plural(meta.total, "product")}
          {filters.q && (
            <>
              {" "}
              for <strong className="text-ink">{filters.q}</strong>
            </>
          )}
        </h2>
        {products.length ? (
          <>
            <ProductGrid products={products} belts />
            <div className="mt-14">
              <Pagination page={meta.page} totalPages={meta.totalPages} href={(page) => exploreHref(filters, { page: page > 1 ? String(page) : undefined })} />
            </div>
          </>
        ) : (
          <EmptyState title="No products match" text="Try a shorter search, remove a filter, or describe what you need to the assistant.">
            <Button asChild>
              <Link href="/explore">Clear everything</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/finder">Ask the assistant</Link>
            </Button>
          </EmptyState>
        )}
      </section>
    </>
  );
}
