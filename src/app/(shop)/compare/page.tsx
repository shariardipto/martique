import type { Metadata } from "next";
import { Scales } from "@/components/art/compare";
import { PageSky } from "@/components/shared/page-sky";
import { Compare, type ReadySet } from "@/features/compare/compare";
import { ApiError, publicApi } from "@/lib/api";
import { MAX_COMPARED } from "@/lib/compare";
import type { Page, Product, ProductDetail } from "@/lib/types";

export const metadata: Metadata = {
  title: "Compare products",
  description: "Put up to three products next to each other, and see where they differ in price, reviews, files and programs.",
};

/** A product that is gone is left out. Any other trouble is told, because the products may still be there. */
const getProduct = (slug: string) =>
  publicApi<{ data: ProductDetail & { related: Product[] } }>(`/products/${encodeURIComponent(slug)}`, { revalidate: 0 }).then(
    ({ data }) => data,
    (error) => {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    },
  );

/** The three best sellers of every type. */
async function getSets(): Promise<ReadySet[]> {
  const { data } = await publicApi<Page<Product>>("/products?sort=popular&limit=48").catch(() => ({ data: [] as Product[] }));
  const types = new Map<string, ReadySet>();
  for (const product of data) {
    const { slug, name } = product.category;
    const set = types.get(slug) ?? { slug, name, products: [] };
    if (set.products.length < MAX_COMPARED) set.products.push(product);
    types.set(slug, set);
  }
  return [...types.values()].filter(({ products }) => products.length > 1);
}

export default async function ComparePage({ searchParams }: PageProps<"/compare">) {
  const { items } = await searchParams;
  const asked = [...new Set(String(items ?? "").split(",").filter(Boolean))].slice(0, MAX_COMPARED);
  const products = (await Promise.all(asked.map(getProduct))).filter((product) => product !== null);
  const sets = products.length ? [] : await getSets();

  return (
    <>
      <PageSky title="Side by side" art={<Scales className="mx-auto w-[clamp(11rem,52vw,15rem)] lg:w-full" />} artOnPhones>
        <p className="mt-5 max-w-xl text-lg font-medium text-balance max-lg:mx-auto">Up to three products on the blocks. You say what counts, and the best one goes up.</p>
      </PageSky>
      <Compare products={products} asked={asked} sets={sets} />
    </>
  );
}
