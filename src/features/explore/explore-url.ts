export const sorts = [
  { value: "newest", label: "Recently added" },
  { value: "popular", label: "Best selling" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export const filterKeys = ["q", "category", "min", "max", "rating", "type", "sort", "page"] as const;
export type Filters = Partial<Record<(typeof filterKeys)[number], string>>;

/** Keeps only the filters this page knows, so the address stays short and safe. */
export function readFilters(params: Record<string, string | string[] | undefined>): Filters {
  const filters: Filters = {};
  for (const key of filterKeys) {
    const value = params[key];
    const one = Array.isArray(value) ? value[0] : value;
    if (one?.trim()) filters[key] = one.trim().slice(0, 80);
  }
  return filters;
}

export function toQuery(filters: Filters) {
  const query = new URLSearchParams();
  for (const key of filterKeys) if (filters[key]) query.set(key, filters[key]);
  return query.toString();
}

/** Any new filter starts again from page 1. */
export function exploreHref(filters: Filters, change: Filters = {}) {
  const query = toQuery({ ...filters, page: undefined, ...change });
  return query ? `/explore?${query}` : "/explore";
}
