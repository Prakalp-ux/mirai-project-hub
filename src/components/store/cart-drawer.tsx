import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { storeSettings } from "@/data/store-settings";
import { formatINR } from "@/lib/pricing";
import { useShop, type DetailedLine } from "@/lib/shop";

export function CartLineRow({ line, onNavigate }: { line: DetailedLine; onNavigate?: () => void }) {
  const { setQuantity, removeLine } = useShop();
  return (
    <li className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-5">
      <Link
        to="/product/$slug"
        params={{ slug: line.product.slug }}
        {...(onNavigate ? { onClick: onNavigate } : {})}
        className="block aspect-[4/5] overflow-hidden bg-charcoal"
      >
        <img
          src={line.product.images[0]}
          alt={line.product.name}
          loading="lazy"
          width={160}
          height={200}
          className="size-full object-cover"
        />
      </Link>
      <div className="min-w-0">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <div className="min-w-0">
            <p className="font-display text-lg leading-tight">{line.product.name}</p>
            <p className="mt-1 text-xs text-taupe">
              {line.color} / {line.size}
            </p>
          </div>
          <button
            type="button"
            aria-label={`Remove ${line.product.name} from bag`}
            onClick={() => removeLine(line.key)}
            className="grid size-9 shrink-0 place-items-center text-taupe hover:text-gold"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center border border-border">
            <button
              type="button"
              aria-label={`Decrease quantity of ${line.product.name}`}
              onClick={() => setQuantity(line.key, line.quantity - 1)}
              className="grid size-9 place-items-center hover:text-gold"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="min-w-8 text-center text-sm tabular-nums" aria-live="polite">
              {line.quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity of ${line.product.name}`}
              disabled={line.quantity >= line.stock}
              onClick={() => setQuantity(line.key, line.quantity + 1)}
              className="grid size-9 place-items-center hover:text-gold disabled:opacity-30"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <p className="text-sm">
            <span className="font-semibold">{formatINR(line.unitPrice * line.quantity)}</span>
            {line.compareAt !== null && (
              <span className="ml-2 text-taupe line-through">
                {formatINR(line.compareAt * line.quantity)}
              </span>
            )}
          </p>
        </div>
      </div>
    </li>
  );
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, lines, totals, count } = useShop();
  const close = () => setCartOpen(false);
  const toFree = storeSettings.freeShippingThreshold - totals.subtotal;

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col border-border bg-obsidian sm:max-w-md">
        <SheetHeader className="text-left">
          <SheetTitle className="font-display text-3xl font-medium">Your bag</SheetTitle>
          <SheetDescription className="text-taupe">
            {count === 0 ? "Nothing here yet." : `${count} ${count === 1 ? "item" : "items"}`}
          </SheetDescription>
        </SheetHeader>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <p className="max-w-60 text-sm text-taupe">
              Your bag is empty. Find the pieces that move with you.
            </p>
            <Link
              to="/collections/$slug"
              params={{ slug: "all" }}
              onClick={close}
              className="btn-gold"
            >
              Shop all products
            </Link>
          </div>
        ) : (
          <>
            <ul className="-mr-2 flex-1 divide-y divide-border overflow-y-auto pr-2">
              {lines.map((line) => (
                <CartLineRow key={line.key} line={line} onNavigate={close} />
              ))}
            </ul>
            <div className="space-y-4 border-t border-border pt-5">
              <p className="text-xs text-taupe">
                {toFree > 0
                  ? `Add ${formatINR(toFree)} more for free shipping.`
                  : "This order qualifies for free shipping."}
              </p>
              <p className="flex items-baseline justify-between">
                <span className="eyebrow text-taupe">Subtotal</span>
                <span className="text-lg font-semibold">{formatINR(totals.subtotal)}</span>
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/cart" onClick={close} className="btn-line px-3">
                  View bag
                </Link>
                <Link to="/checkout" onClick={close} className="btn-gold px-3">
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
