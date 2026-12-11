import type { Product } from "@/data/types";
import { formatINR, getPricing } from "@/lib/pricing";
import { useShop } from "@/lib/shop";
import { cn } from "@/lib/utils";

export function Price({ product, large = false }: { product: Product; large?: boolean }) {
  const { promoActive } = useShop();
  const pricing = getPricing(product, promoActive);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2.5 gap-y-1", large ? "text-xl" : "text-sm")}>
      <span className="font-semibold text-ivory">{formatINR(pricing.current)}</span>
      {pricing.compareAt !== null && (
        <>
          <span className="text-taupe line-through">
            <span className="sr-only">Regular price </span>
            {formatINR(pricing.compareAt)}
          </span>
          <span className="text-[0.7em] font-semibold tracking-[0.14em] text-gold">
            {pricing.percent}% OFF
          </span>
        </>
      )}
    </p>
  );
}
