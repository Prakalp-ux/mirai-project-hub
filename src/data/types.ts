export type Gender = "men" | "women";
export type ProductType = "sportswear" | "innerwear";

export interface ProductColor {
  name: string;
  /** CSS colour used for the swatch. */
  swatch: string;
}

export interface Product {
  slug: string;
  name: string;
  gender: Gender;
  type: ProductType;
  /** Display category, e.g. "Men's Sportswear". */
  category: string;
  /** Promotional selling price in INR, charged while the promotion is active. */
  price: number;
  /** Regular price in INR; charged when no promotion is active. */
  compareAt?: number;
  badge?: string;
  description: string;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  /** Units in stock per variant, keyed by variantKey(color, size). */
  inventory: Record<string, number>;
  isNew: boolean;
  bestseller: boolean;
  essential: boolean;
  /** ISO date the product was added; drives "Newest" sorting. */
  addedAt: string;
}

export interface Promotion {
  active: boolean;
  name: string;
  /** ISO dates; null means no limit on that side. */
  startsAt: string | null;
  endsAt: string | null;
}

export interface DiscountCode {
  code: string;
  percent: number;
  active: boolean;
}

export interface CartLine {
  slug: string;
  color: string;
  size: string;
  quantity: number;
}

export const variantKey = (color: string, size: string) => `${color}/${size}`;
