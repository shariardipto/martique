import type { MetadataRoute } from "next";
import { publicApi, publicList } from "@/lib/api";
import type { Category, Page, Product, Store } from "@/lib/types";

export const revalidate = 3600;

const site = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const pages = ["", "/explore", "/finder", "/become-a-seller", "/about", "/contact", "/privacy", "/terms"];

async function allProducts() {
  const found: Product[] = [];
  for (let page = 1, last = 1; page <= last; page++) {
    const { data, meta } = await publicApi<Page<Product>>(`/products?limit=48&page=${page}`, { revalidate });
    found.push(...data);
    last = Math.min(meta.totalPages, 100);
  }
  return found;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories, stores] = await Promise.all([
    allProducts().catch(() => []),
    publicList<Category>("/categories"),
    publicList<Store>("/sellers/featured"),
  ]);
  return [
    ...pages.map((path) => ({ url: `${site}${path}` })),
    ...categories.map(({ slug }) => ({ url: `${site}/explore?category=${slug}` })),
    ...products.map(({ slug, createdAt }) => ({ url: `${site}/products/${slug}`, lastModified: createdAt })),
    ...stores.map(({ slug }) => ({ url: `${site}/sellers/${slug}` })),
  ];
}
