import type { Product } from "@/data/types";
import { getPricing } from "@/lib/pricing";

/** Filters, sorting and paging for product listings; all of it lives in the URL. */
export interface ListingSearch {
  q?: string;
  gender?: string;
  type?: string;
  size?: string;
  color?: string;
  max?: number;
  stock?: boolean;
  sale?: boolean;
  sort?: string;
  show?: number;
}

export type ListingPatch = { [K in keyof ListingSearch]?: ListingSearch[K] | undefined };

export const PAGE_SIZE = 8;

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v : undefined);
const num = (v: unknown) => {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

export function parseListingSearch(raw: Record<string, unknown>): ListingSearch {
  return mergeListingSearch(
    {},
    {
      q: str(raw["q"]),
      gender: str(raw["gender"]),
      type: str(raw["type"]),
      size: str(raw["size"]),
      color: str(raw["color"]),
      max: num(raw["max"]),
      stock: raw["stock"] === true || raw["stock"] === "true" ? true : undefined,
      sale: raw["sale"] === true || raw["sale"] === "true" ? true : undefined,
      sort: str(raw["sort"]),
      show: num(raw["show"]),
    },
  );
}

/** Applies a patch; undefined removes the key so URLs stay clean. */
export function mergeListingSearch(prev: ListingSearch, patch: ListingPatch): ListingSearch {
  const merged: Record<string, unknown> = { ...prev, ...patch };
  for (const key of Object.keys(merged)) {
    if (merged[key] === undefined) delete merged[key];
  }
  return merged as ListingSearch;
}

export function matchesQuery(product: Product, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
  return needle.split(/\s+/).every((word) => haystack.includes(word));
}

const inStock = (p: Product) => Object.values(p.inventory).some((n) => n > 0);

export function applyListing(
  products: Product[],
  search: ListingSearch,
  promoActive: boolean,
): Product[] {
  const filtered = products.filter((p) => {
    if (search.q && !matchesQuery(p, search.q)) return false;
    if (search.gender && p.gender !== search.gender) return false;
    if (search.type && p.type !== search.type) return false;
    if (search.size && !p.sizes.includes(search.size)) return false;
    if (search.color && !p.colors.some((c) => c.name === search.color)) return false;
    if (search.max && getPricing(p, promoActive).current > search.max) return false;
    if (search.stock && !inStock(p)) return false;
    if (search.sale && getPricing(p, promoActive).percent === 0) return false;
    return true;
  });
  const price = (p: Product) => getPricing(p, promoActive).current;
  switch (search.sort) {
    case "newest":
      return [...filtered].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    case "price-asc":
      return [...filtered].sort((a, b) => price(a) - price(b));
    case "price-desc":
      return [...filtered].sort((a, b) => price(b) - price(a));
    default:
      return filtered;
  }
}
