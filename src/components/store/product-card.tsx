import { Link } from "@tanstack/react-router";
import { Eye, Heart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Product } from "@/data/types";
import { getPricing } from "@/lib/pricing";
import { useShop } from "@/lib/shop";
import { cn } from "@/lib/utils";

import { Price } from "./price";
import { useVariant, VariantPicker } from "./variant-picker";

export function WishlistButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const { wishlist, toggleWishlist, ready } = useShop();
  const saved = ready && wishlist.includes(product.slug);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      onClick={() => {
        toggleWishlist(product.slug);
        toast(saved ? "Removed from your wishlist." : "Saved to your wishlist.");
      }}
      className={cn(
        "grid size-10 place-items-center rounded-full bg-obsidian/70 text-ivory backdrop-blur-sm transition-colors hover:text-gold",
        className,
      )}
    >
      <Heart className={cn("size-4", saved && "fill-gold text-gold")} />
    </button>
  );
}

export function QuickView({
  product,
  open,
  onOpenChange,
  onAdded,
}: {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdded?: () => void;
}) {
  const variant = useVariant(product);
  const { addToCart, setCartOpen } = useShop();

  const add = () => {
    const line = variant.validate();
    if (!line) return;
    const result = addToCart(line);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(result.message);
    onOpenChange(false);
    onAdded?.();
    setCartOpen(true);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-3xl gap-0 overflow-y-auto border-border bg-charcoal p-0">
        <div className="grid sm:grid-cols-2">
          <img
            src={product.images[0]}
            alt={`${product.name} — ${product.category}`}
            width={1152}
            height={1440}
            className="aspect-[4/5] size-full max-h-[40vh] object-cover sm:max-h-none"
          />
          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow text-gold">{product.category}</p>
            <DialogTitle className="mt-3 font-display text-3xl font-medium leading-tight">
              {product.name}
            </DialogTitle>
            <div className="mt-3">
              <Price product={product} large />
            </div>
            <DialogDescription className="mt-4 text-sm leading-relaxed text-taupe">
              {product.description}
            </DialogDescription>
            <div className="mt-6">
              <VariantPicker product={product} variant={variant} />
            </div>
            <button type="button" onClick={add} className="btn-gold mt-2 w-full">
              Add to bag
            </button>
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              onClick={() => onOpenChange(false)}
              className="mt-4 text-center text-xs tracking-[0.2em] text-taupe uppercase underline-offset-4 hover:text-gold hover:underline"
            >
              View full details
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProductCard({
  product,
  onAdded,
  addLabel = "Quick add",
}: {
  product: Product;
  onAdded?: () => void;
  addLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const { promoActive } = useShop();
  const pricing = getPricing(product, promoActive);
  const badge = product.badge ?? (pricing.percent > 0 ? "SALE" : null);

  return (
    <article className="group flex min-w-0 flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="block size-full"
          aria-label={product.name}
        >
          <img
            src={product.images[0]}
            alt={`${product.name} — ${product.category}`}
            loading="lazy"
            width={1152}
            height={1440}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        {badge && (
          <span className="absolute left-0 top-3 bg-obsidian/85 px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.2em] text-gold backdrop-blur-sm">
            {badge}
          </span>
        )}
        <div className="absolute right-2 top-2 flex flex-col gap-2">
          <WishlistButton product={product} />
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => setOpen(true)}
            className="grid size-10 place-items-center rounded-full bg-obsidian/70 text-ivory backdrop-blur-sm transition-colors hover:text-gold"
          >
            <Eye className="size-4" />
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-taupe uppercase">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-display text-lg leading-snug sm:text-xl">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="transition-colors hover:text-gold"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-2">
          <Price product={product} />
        </div>
        <ul className="mt-3 flex gap-1.5" aria-label="Available colours">
          {product.colors.map((c) => (
            <li
              key={c.name}
              title={c.name}
              className="size-3.5 rounded-full border border-ivory/25"
              style={{ backgroundColor: c.swatch }}
            >
              <span className="sr-only">{c.name}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-line mt-4 min-h-11 w-full px-3 py-2"
        >
          {addLabel}
        </button>
      </div>
      {open && <QuickView product={product} open={open} onOpenChange={setOpen} {...(onAdded ? { onAdded } : {})} />}
    </article>
  );
}

export function ProductGrid({
  products,
  onAdded,
  addLabel,
}: {
  products: Product[];
  onAdded?: (product: Product) => void;
  addLabel?: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-12 max-[339px]:grid-cols-1 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => (
        <ProductCard
          key={p.slug}
          product={p}
          {...(onAdded ? { onAdded: () => onAdded(p) } : {})}
          {...(addLabel ? { addLabel } : {})}
        />
      ))}
    </div>
  );
}
