import { useState } from "react";

import type { CartLine, Product } from "@/data/types";
import { stockFor } from "@/lib/shop";
import { cn } from "@/lib/utils";

/** Colour and size choice for one product, with validation before it can go in the bag. */
export function useVariant(product: Product) {
  const onlyColor = product.colors.length === 1 ? (product.colors[0]?.name ?? null) : null;
  const [color, setColor] = useState<string | null>(onlyColor);
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stock = color && size ? stockFor(product, color, size) : null;

  const validate = (quantity = 1): CartLine | null => {
    if (!color) {
      setError("Please choose a colour.");
      return null;
    }
    if (!size) {
      setError("Please choose a size.");
      return null;
    }
    if (stockFor(product, color, size) <= 0) {
      setError("That size and colour is out of stock.");
      return null;
    }
    setError(null);
    return { slug: product.slug, color, size, quantity };
  };

  return {
    color,
    size,
    error,
    stock,
    validate,
    pickColor: (c: string) => {
      setColor(c);
      setError(null);
      if (size && stockFor(product, c, size) <= 0) setSize(null);
    },
    pickSize: (s: string) => {
      setSize(s);
      setError(null);
    },
  };
}

export function VariantPicker({
  product,
  variant,
}: {
  product: Product;
  variant: ReturnType<typeof useVariant>;
}) {
  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="eyebrow text-taupe">
          Colour{variant.color ? <span className="text-ivory"> — {variant.color}</span> : null}
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={variant.color === c.name}
              aria-label={c.name}
              title={c.name}
              onClick={() => variant.pickColor(c.name)}
              className={cn(
                "size-9 rounded-full border p-1 transition-colors",
                variant.color === c.name ? "border-gold" : "border-border hover:border-taupe",
              )}
            >
              <span
                className="block size-full rounded-full border border-ivory/15"
                style={{ backgroundColor: c.swatch }}
              />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="eyebrow text-taupe">
          Size{variant.size ? <span className="text-ivory"> — {variant.size}</span> : null}
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((s) => {
            const soldOut = variant.color
              ? stockFor(product, variant.color, s) <= 0
              : product.colors.every((c) => stockFor(product, c.name, s) <= 0);
            return (
              <button
                key={s}
                type="button"
                disabled={soldOut}
                aria-pressed={variant.size === s}
                aria-label={soldOut ? `Size ${s}, out of stock` : `Size ${s}`}
                onClick={() => variant.pickSize(s)}
                className={cn(
                  "min-h-11 min-w-12 border px-3 text-xs font-semibold tracking-[0.12em] transition-colors",
                  variant.size === s
                    ? "border-gold bg-gold text-obsidian"
                    : "border-border text-ivory hover:border-gold",
                  soldOut && "cursor-not-allowed text-taupe/50 line-through hover:border-border",
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>
      <p role="alert" className="min-h-5 text-sm text-destructive">
        {variant.error}
      </p>
    </div>
  );
}
