import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getProduct } from "@/data/products";
import { discountCodes, promotion, storeSettings } from "@/data/store-settings";
import { variantKey, type CartLine, type DiscountCode, type Product } from "@/data/types";
import {
  cartTotals,
  findDiscountCode,
  getPricing,
  isPromotionActive,
  type Totals,
} from "@/lib/pricing";

const STORAGE_KEY = "alpha-shop-v1";

interface Saved {
  cart: CartLine[];
  wishlist: string[];
  recent: string[];
  code: string | null;
}

export interface DetailedLine extends CartLine {
  key: string;
  product: Product;
  unitPrice: number;
  compareAt: number | null;
  stock: number;
}

interface ShopValue {
  /** False until saved items have been read from this device. */
  ready: boolean;
  promoActive: boolean;
  lines: DetailedLine[];
  count: number;
  totals: Totals;
  appliedCode: DiscountCode | null;
  wishlist: string[];
  recent: string[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (line: CartLine) => { ok: boolean; message: string };
  setQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  applyCode: (input: string) => boolean;
  removeCode: () => void;
  toggleWishlist: (slug: string) => void;
  markViewed: (slug: string) => void;
}

const ShopContext = createContext<ShopValue | null>(null);

export const lineKey = (l: Pick<CartLine, "slug" | "color" | "size">) =>
  `${l.slug}|${l.color}|${l.size}`;

export const stockFor = (product: Product, color: string, size: string) =>
  product.inventory[variantKey(color, size)] ?? 0;

export function ShopProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>({ cart: [], wishlist: [], recent: [], code: null });
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const promoActive = isPromotionActive(promotion);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Saved>;
        setSaved({
          cart: Array.isArray(parsed.cart) ? parsed.cart : [],
          wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
          recent: Array.isArray(parsed.recent) ? parsed.recent : [],
          code: typeof parsed.code === "string" ? parsed.code : null,
        });
      }
    } catch {
      // Unreadable saved data: start with an empty bag.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Storage unavailable (private mode): the bag lasts for this visit only.
    }
  }, [saved, ready]);

  const lines = useMemo<DetailedLine[]>(() => {
    const out: DetailedLine[] = [];
    for (const line of saved.cart) {
      const product = getProduct(line.slug);
      if (!product) continue;
      const pricing = getPricing(product, promoActive);
      out.push({
        ...line,
        key: lineKey(line),
        product,
        unitPrice: pricing.current,
        compareAt: pricing.compareAt,
        stock: stockFor(product, line.color, line.size),
      });
    }
    return out;
  }, [saved.cart, promoActive]);

  const appliedCode = saved.code ? findDiscountCode(saved.code, discountCodes) : null;
  const totals = useMemo(
    () => cartTotals(lines, appliedCode, storeSettings),
    [lines, appliedCode],
  );
  const count = lines.reduce((n, l) => n + l.quantity, 0);

  const addToCart = useCallback<ShopValue["addToCart"]>(
    (line) => {
      const product = getProduct(line.slug);
      if (!product) return { ok: false, message: "This product is no longer available." };
      const stock = stockFor(product, line.color, line.size);
      if (stock <= 0) return { ok: false, message: "That size and colour is out of stock." };
      const key = lineKey(line);
      const existing = saved.cart.find((l) => lineKey(l) === key);
      const wanted = (existing?.quantity ?? 0) + line.quantity;
      const quantity = Math.min(wanted, stock);
      setSaved((s) => ({
        ...s,
        cart: existing
          ? s.cart.map((l) => (lineKey(l) === key ? { ...l, quantity } : l))
          : [...s.cart, { ...line, quantity }],
      }));
      return {
        ok: true,
        message:
          wanted > stock
            ? `Only ${stock} available — your bag has been set to ${stock}.`
            : `${product.name} added to your bag.`,
      };
    },
    [saved.cart],
  );

  const setQuantity = useCallback((key: string, quantity: number) => {
    setSaved((s) => ({
      ...s,
      cart: s.cart.flatMap((l) => {
        if (lineKey(l) !== key) return [l];
        const product = getProduct(l.slug);
        const stock = product ? stockFor(product, l.color, l.size) : 0;
        const next = Math.min(Math.max(quantity, 0), stock);
        return next > 0 ? [{ ...l, quantity: next }] : [];
      }),
    }));
  }, []);

  const removeLine = useCallback((key: string) => {
    setSaved((s) => ({ ...s, cart: s.cart.filter((l) => lineKey(l) !== key) }));
  }, []);

  const clearCart = useCallback(() => setSaved((s) => ({ ...s, cart: [], code: null })), []);

  const applyCode = useCallback((input: string) => {
    const found = findDiscountCode(input, discountCodes);
    if (!found) return false;
    setSaved((s) => ({ ...s, code: found.code }));
    return true;
  }, []);

  const removeCode = useCallback(() => setSaved((s) => ({ ...s, code: null })), []);

  const toggleWishlist = useCallback((slug: string) => {
    setSaved((s) => ({
      ...s,
      wishlist: s.wishlist.includes(slug)
        ? s.wishlist.filter((x) => x !== slug)
        : [...s.wishlist, slug],
    }));
  }, []);

  const markViewed = useCallback((slug: string) => {
    setSaved((s) =>
      s.recent[0] === slug
        ? s
        : { ...s, recent: [slug, ...s.recent.filter((x) => x !== slug)].slice(0, 8) },
    );
  }, []);

  const value: ShopValue = {
    ready,
    promoActive,
    lines,
    count,
    totals,
    appliedCode,
    wishlist: saved.wishlist,
    recent: saved.recent,
    cartOpen,
    setCartOpen,
    addToCart,
    setQuantity,
    removeLine,
    clearCart,
    applyCode,
    removeCode,
    toggleWishlist,
    markViewed,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
