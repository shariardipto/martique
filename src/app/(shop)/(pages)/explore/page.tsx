import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FoldSearching } from "@/components/art/people";
import { beltImage } from "@/components/art/patterns";
import { SideStars, Stars } from "@/components/art/scenery";
import { Pagination } from "@/components/shared/pagination";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { BrowseProvider, Results, SearchBar, Toolbar, TypeCounter, Valance } from "@/features/explore/browse";
import { exploreHref, readFilters, toQuery } from "@/features/explore/explore-url";
import { ProductGrid } from "@/features/products/product-card";
import { publicApi, publicList } from "@/lib/api";
import type { Category, Page, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BRAND_HUE, PageHue } from "@/theme/hue";

export async function generateMetadata({ searchParams }: PageProps<"/explore">): Promise<Metadata> {
  const { category: slug } = readFilters(await searchParams);
  const category = slug && (await publicList<Category>("/categories")).find((one) => one.slug === slug);
  return category
    ? { title: category.name, description: category.description }
    : { title: "Explore products", description: "Search and filter website templates, UI kits, source code, graphics, illustrations, e-books and slides." };
}

export default async function ExplorePage({ searchParams }: PageProps<"/explore">) {
  const filters = readFilters(await searchParams);
  const region = (await cookies()).get("region")?.value;
  const [categories, { data: products, meta }] = await Promise.all([
    publicList<Category>("/categories"),
    publicApi<Page<Product>>(`/products?${toQuery(filters)}`, { revalidate: 0, region }),
  ]);
  const category = categories.find(({ slug }) => slug === filters.category);

  return (
    <BrowseProvider filters={filters}>
      <PageHue hue={category?.hue ?? BRAND_HUE} />
      <section className="night relative bg-stage">
        <SideStars />
        {/* Only between the title and the search field, so no star sits on words. */}
        <Stars className="left-[43%] hidden w-[13%] overflow-hidden xl:block" />
        <div className={cn(container, "relative grid gap-x-12 pt-9 lg:grid-cols-[1fr_26rem] lg:items-end lg:pt-6 xl:grid-cols-[1fr_33rem]")}>
          <div>
            <h1 className="text-[clamp(2.7rem,4.7vw,4.4rem)] leading-[0.98]">{category?.name ?? "Explore products"}</h1>
            <p className="mt-4 max-w-lg text-lg font-medium">{category?.description ?? "Everything on the shelves, from creators we've checked by hand."}</p>
          </div>
          <div className="mt-20 lg:mt-22">
            <SearchBar />
            <p className="mt-4 text-center max-sm:text-[0.95rem] lg:text-right">
              Can&apos;t find the right word?{" "}
              <Link href="/finder" className="font-semibold whitespace-nowrap underline underline-offset-4">
                Ask the assistant
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-2 lg:mt-5">
          <TypeCounter categories={categories} />
        </div>
      </section>
      <section className="relative overflow-x-clip pb-20">
        <Valance className="-mt-px" />
        <div className={cn(container, "pt-8 lg:pt-10")}>
          <Toolbar total={meta.total} />
          <Results>
            {products.length ? (
              <>
                <ProductGrid key={toQuery(filters)} products={products} belts eager className="riding mt-9" />
                <div className="mt-14">
                  <Pagination page={meta.page} totalPages={meta.totalPages} href={(page) => `${exploreHref(filters, { page: page > 1 ? String(page) : undefined })}#products`} />
                </div>
              </>
            ) : (
              <div className="belt relative mt-12 pb-[66px] text-center" style={{ "--belt": beltImage } as CSSProperties}>
                <h3 className="text-3xl font-bold sm:text-4xl">Nothing on the belt</h3>
                <p className="mx-auto mt-3 max-w-md text-lg">Try a shorter search, remove a filter, or tell the assistant what you need.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button asChild size="lg">
                    <Link href="/explore">Show everything</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href={filters.q ? `/finder?request=${encodeURIComponent(filters.q)}` : "/finder"}>Ask the assistant</Link>
                  </Button>
                </div>
                <FoldSearching className="relative z-10 mx-auto mt-6 -mb-1.5 w-64" />
              </div>
            )}
          </Results>
        </div>
      </section>
    </BrowseProvider>
  );
}
