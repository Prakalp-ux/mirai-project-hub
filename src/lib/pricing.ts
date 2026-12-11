import type { DiscountCode, Product, Promotion } from "@/data/types";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
export const formatINR = (amount: number) => `₹${inr.format(amount)}`;

/** Whole-number discount from the two configured prices; 0 when there is no valid discount. */
export function discountPercent(price: number, compareAt?: number | null): number {
  if (!compareAt || price <= 0 || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function isPromotionActive(promo: Promotion, now: Date = new Date()): boolean {
  if (!promo.active) return false;
  if (promo.startsAt && now < new Date(promo.startsAt)) return false;
  if (promo.endsAt && now > new Date(promo.endsAt)) return false;
  return true;
}

export interface Pricing {
  current: number;
  compareAt: number | null;
  percent: number;
}

/** The one place a product's price is decided: sale price during the promotion, regular price otherwise. */
export function getPricing(
  product: Pick<Product, "price" | "compareAt">,
  promoActive: boolean,
): Pricing {
  const percent = discountPercent(product.price, product.compareAt);
  if (percent > 0 && product.compareAt !== undefined) {
    return promoActive
      ? { current: product.price, compareAt: product.compareAt, percent }
      : { current: product.compareAt, compareAt: null, percent: 0 };
  }
  return { current: product.price, compareAt: null, percent: 0 };
}

/** Largest real discount in the catalogue, so "UP TO X% OFF" always matches product prices. */
export function maxDiscount(
  products: Pick<Product, "price" | "compareAt">[],
  promoActive: boolean,
): number {
  return products.reduce((max, p) => Math.max(max, getPricing(p, promoActive).percent), 0);
}

export function findDiscountCode(input: string, codes: DiscountCode[]): DiscountCode | null {
  const wanted = input.trim().toUpperCase();
  if (!wanted) return null;
  return codes.find((c) => c.active && c.code.toUpperCase() === wanted) ?? null;
}

export interface Totals {
  subtotal: number;
  codeDiscount: number;
  shipping: number;
  total: number;
}

export function cartTotals(
  items: { unitPrice: number; quantity: number }[],
  code: DiscountCode | null,
  shippingRules: { freeShippingThreshold: number; shippingFlatRate: number },
): Totals {
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const codeDiscount = code ? Math.round((subtotal * code.percent) / 100) : 0;
  const afterDiscount = subtotal - codeDiscount;
  const shipping =
    subtotal === 0 || afterDiscount >= shippingRules.freeShippingThreshold
      ? 0
      : shippingRules.shippingFlatRate;
  return { subtotal, codeDiscount, shipping, total: afterDiscount + shipping };
}
