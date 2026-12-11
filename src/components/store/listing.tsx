import { SlidersHorizontal } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import type { HiddenFilter } from "@/data/products";
import type { Product } from "@/data/types";
import {
  applyListing,
  PAGE_SIZE,
  type ListingPatch,
  type ListingSearch,
} from "@/lib/listing";
import { formatINR, getPricing } from "@/lib/pricing";
import { useShop } from "@/lib/shop";
import { cn } from "@/lib/utils";

import { ProductGrid } from "./product-card";

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];
const SORTS = [
  ["featured", "Featured"],
  ["newest", "Newest"],
  ["price-asc", "Price: Low to High"],
  ["price-desc", "Price: High to Low"],
] as const;

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-10 border px-3 text-xs font-semibold tracking-[0.12em] transition-colors",
        active ? "border-gold bg-gold text-obsidian" : "border-border text-ivory hover:border-gold",
      )}
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border py-5">
      <legend className="eyebrow float-left mb-3 w-full text-gold">{label}</legend>
      <div className="clear-both flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export function Listing({
  eyebrow,
  title,
  blurb,
  base,
  search,
  onChange,
  hide = [],
  searchBox = false,
  emptyMessage,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
  base: Product[];
  search: ListingSearch;
  onChange: (patch: ListingPatch) => void;
  hide?: HiddenFilter[];
  searchBox?: boolean;
  emptyMessage?: string;
}) {
  const { promoActive } = useShop();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draft, setDraft] = useState(search.q ?? "");

  const results = applyListing(base, search, promoActive);
  const show = search.show ?? PAGE_SIZE;
  const visible = results.slice(0, show);

  const sizes = SIZE_ORDER.filter((s) => base.some((p) => p.sizes.includes(s)));
  const colors = Array.from(new Set(base.flatMap((p) => p.colors.map((c) => c.name))));
  const prices = base.map((p) => getPricing(p, promoActive).current);
  const minPrice = prices.length ? Math.floor(Math.min(...prices) / 100) * 100 : 0;
  const maxPrice = prices.length ? Math.ceil(Math.max(...prices) / 100) * 100 : 0;
  const anyDiscount = base.some((p) => getPricing(p, promoActive).percent > 0);

  const set = (patch: ListingPatch) => onChange({ ...patch, show: undefined });
  const toggle = <K extends "gender" | "type" | "size" | "color">(key: K, value: string) =>
    set({ [key]: search[key] === value ? undefined : value } as ListingPatch);

  const activeCount = [
    search.gender,
    search.type,
    search.size,
    search.color,
    search.max,
    search.stock,
    search.sale,
  ].filter(Boolean).length;

  const clear = () =>
    set({
      gender: undefined,
      type: undefined,
      size: undefined,
      color: undefined,
      max: undefined,
      stock: undefined,
      sale: undefined,
    });

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    set({ q: draft.trim() || undefined });
  };

  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-24 pt-12 sm:px-8 lg:px-10 lg:pt-16">
      <header className="max-w-2xl">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl font-medium leading-none sm:text-6xl">{title}</h1>
        <p className="mt-4 text-taupe">{blurb}</p>
        {searchBox && (
          <form onSubmit={submitSearch} role="search" className="mt-8 flex gap-2">
            <label htmlFor="results-search" className="sr-only">
              Search products
            </label>
            <input
              id="results-search"
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Search by name, category or description"
              className="field"
            />
            <button type="submit" className="btn-gold px-5">
              Search
            </button>
          </form>
        )}
      </header>

      <div className="mt-10 grid gap-x-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Filters">
          <div className="flex items-center justify-between gap-3 pb-4">
            <button
              type="button"
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen((o) => !o)}
              className="btn-line min-h-11 px-4 py-2 lg:hidden"
            >
              <SlidersHorizontal className="size-4" />
              Filters{activeCount ? ` (${activeCount})` : ""}
            </button>
            <p className="eyebrow hidden text-ivory lg:block">
              Filters{activeCount ? ` (${activeCount})` : ""}
            </p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clear}
                className="text-xs text-taupe underline underline-offset-4 hover:text-gold"
              >
                Clear all
              </button>
            )}
          </div>
          <div className={cn(filtersOpen ? "block" : "hidden", "lg:block")}>
            {!hide.includes("gender") && (
              <Group label="Collection">
                <Chip active={search.gender === "men"} onClick={() => toggle("gender", "men")}>
                  MEN
                </Chip>
                <Chip active={search.gender === "women"} onClick={() => toggle("gender", "women")}>
                  WOMEN
                </Chip>
              </Group>
            )}
            {!hide.includes("type") && (
              <Group label="Product type">
                <Chip
                  active={search.type === "sportswear"}
                  onClick={() => toggle("type", "sportswear")}
                >
                  SPORTSWEAR
                </Chip>
                <Chip
                  active={search.type === "innerwear"}
                  onClick={() => toggle("type", "innerwear")}
                >
                  INNERWEAR
                </Chip>
              </Group>
            )}
            {sizes.length > 0 && (
              <Group label="Size">
                {sizes.map((s) => (
                  <Chip key={s} active={search.size === s} onClick={() => toggle("size", s)}>
                    {s}
                  </Chip>
                ))}
              </Group>
            )}
            {colors.length > 0 && (
              <Group label="Colour">
                {colors.map((c) => (
                  <Chip key={c} active={search.color === c} onClick={() => toggle("color", c)}>
                    {c.toUpperCase()}
                  </Chip>
                ))}
              </Group>
            )}
            {maxPrice > minPrice && (
              <fieldset className="border-t border-border py-5">
                <legend className="eyebrow float-left mb-3 w-full text-gold">Price</legend>
                <label htmlFor="max-price" className="clear-both block text-sm text-taupe">
                  Up to {formatINR(search.max ?? maxPrice)}
                </label>
                <input
                  id="max-price"
                  type="range"
                  min={minPrice}
                  max={maxPrice}
                  step={100}
                  value={Math.min(search.max ?? maxPrice, maxPrice)}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    set({ max: v >= maxPrice ? undefined : v });
                  }}
                  className="mt-3 w-full accent-(--gold)"
                />
              </fieldset>
            )}
            <fieldset className="space-y-3 border-t border-border py-5">
              <legend className="eyebrow float-left mb-3 w-full text-gold">Show only</legend>
              <label className="clear-both flex min-h-9 items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={search.stock === true}
                  onChange={(e) => set({ stock: e.target.checked ? true : undefined })}
                  className="size-4 accent-(--gold)"
                />
                In stock
              </label>
              {!hide.includes("sale") && anyDiscount && (
                <label className="flex min-h-9 items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={search.sale === true}
                    onChange={(e) => set({ sale: e.target.checked ? true : undefined })}
                    className="size-4 accent-(--gold)"
                  />
                  On sale
                </label>
              )}
            </fieldset>
          </div>
        </aside>

        <section aria-label="Products" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <p className="text-sm text-taupe" role="status">
              {results.length} {results.length === 1 ? "product" : "products"}
            </p>
            <label className="flex items-center gap-3 text-xs tracking-[0.18em] text-taupe uppercase">
              Sort by
              <select
                value={search.sort ?? "featured"}
                onChange={(e) =>
                  set({ sort: e.target.value === "featured" ? undefined : e.target.value })
                }
                className="min-h-10 border border-border bg-charcoal px-3 text-sm tracking-normal text-ivory normal-case"
              >
                {SORTS.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {results.length === 0 ? (
            <div className="py-24 text-center">
              <h2 className="font-display text-3xl">Nothing to show</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-taupe">
                {emptyMessage ??
                  (search.q
                    ? `No products match “${search.q}”. Check the spelling or try a broader word.`
                    : "No products match these filters.")}
              </p>
              {activeCount > 0 && (
                <button type="button" onClick={clear} className="btn-line mt-8">
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="pt-8">
              <ProductGrid products={visible} />
              {results.length > visible.length && (
                <div className="mt-14 text-center">
                  <p className="mb-4 text-xs text-taupe">
                    Showing {visible.length} of {results.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => onChange({ show: show + PAGE_SIZE })}
                    className="btn-line"
                  >
                    Load more
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
