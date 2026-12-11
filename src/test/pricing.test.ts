import { describe, expect, it } from "vitest";

import {
  cartTotals,
  discountPercent,
  findDiscountCode,
  getPricing,
  isPromotionActive,
} from "@/lib/pricing";

const rules = { freeShippingThreshold: 1999, shippingFlatRate: 99 };

describe("pricing rules", () => {
  it("calculates the discount from price and compare-at price", () => {
    expect(discountPercent(1499, 1999)).toBe(25);
    expect(discountPercent(699, 899)).toBe(22);
  });

  it("shows no discount when there is no valid compare-at price", () => {
    expect(discountPercent(1499)).toBe(0);
    expect(discountPercent(1499, 1499)).toBe(0);
    expect(discountPercent(1499, 999)).toBe(0);
  });

  it("enforces the promotion's start and end dates", () => {
    const promo = {
      active: true,
      name: "Sale",
      startsAt: "2026-01-10T00:00:00Z",
      endsAt: "2026-01-20T00:00:00Z",
    };
    expect(isPromotionActive(promo, new Date("2026-01-15T00:00:00Z"))).toBe(true);
    expect(isPromotionActive(promo, new Date("2026-01-05T00:00:00Z"))).toBe(false);
    expect(isPromotionActive(promo, new Date("2026-01-25T00:00:00Z"))).toBe(false);
    expect(isPromotionActive({ ...promo, active: false }, new Date("2026-01-15T00:00:00Z"))).toBe(
      false,
    );
  });

  it("charges the sale price only while the promotion is active", () => {
    const product = { price: 1499, compareAt: 1999 };
    expect(getPricing(product, true)).toEqual({ current: 1499, compareAt: 1999, percent: 25 });
    expect(getPricing(product, false)).toEqual({ current: 1999, compareAt: null, percent: 0 });
  });

  it("accepts only configured, active discount codes", () => {
    const codes = [
      { code: "ALPHA10", percent: 10, active: true },
      { code: "OLD", percent: 50, active: false },
    ];
    expect(findDiscountCode(" alpha10 ", codes)?.percent).toBe(10);
    expect(findDiscountCode("OLD", codes)).toBeNull();
    expect(findDiscountCode("NOPE", codes)).toBeNull();
  });

  it("totals the bag with code discount and shipping threshold", () => {
    const items = [{ unitPrice: 1499, quantity: 1 }];
    expect(cartTotals(items, null, rules)).toEqual({
      subtotal: 1499,
      codeDiscount: 0,
      shipping: 99,
      total: 1598,
    });
    const two = [{ unitPrice: 1499, quantity: 2 }];
    expect(cartTotals(two, { code: "ALPHA10", percent: 10, active: true }, rules)).toEqual({
      subtotal: 2998,
      codeDiscount: 300,
      shipping: 0,
      total: 2698,
    });
    expect(cartTotals([], null, rules).total).toBe(0);
  });
});
