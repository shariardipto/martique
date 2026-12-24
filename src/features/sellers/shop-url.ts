export const shopSorts = [
  { value: "popular", label: "Best selling" },
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export interface ShopView {
  category?: string;
  sort: string;
}

/** The address of a shop with its choices. What is normal stays out of it. */
export function shopHref(slug: string, { category, sort }: ShopView, page = 1) {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (sort !== "popular") query.set("sort", sort);
  if (page > 1) query.set("page", String(page));
  return `/sellers/${slug}${query.size ? `?${query}` : ""}`;
}
