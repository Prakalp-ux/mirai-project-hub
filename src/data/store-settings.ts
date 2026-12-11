import type { DiscountCode, Promotion } from "./types";

/**
 * Everything the business owner is expected to confirm or replace lives here.
 * Values in [BRACKETS] are placeholders; prices, codes and shipping are demonstration content.
 */
export const storeSettings = {
  name: "ALPHA",
  currency: "INR",
  /** Shows the "demonstration content" notices across the store. Set false once details are confirmed. */
  demoContent: true,
  /** Orders at or above this amount ship free (demonstration value). */
  freeShippingThreshold: 1999,
  /** Flat shipping charge below the threshold (demonstration value). */
  shippingFlatRate: 99,
  location: "[ENTER FLAGSHIP LOCATION]",
  address: "[ENTER OFFICIAL STORE ADDRESS]",
  phone: "[ENTER OFFICIAL PHONE NUMBER]",
  email: "[ENTER OFFICIAL SUPPORT EMAIL]",
  hours: "[ENTER STORE HOURS]",
  returnsContact: "[ENTER RETURNS & EXCHANGE CONTACT]",
  /** Leave a link empty to show its placeholder instead. */
  social: [
    { label: "Instagram", url: "" },
    { label: "YouTube", url: "" },
    { label: "X", url: "" },
  ],
  paymentsConnected: false,
  accountsConnected: false,
  newsletterConnected: false,
} as const;

/** The sale shows and sale prices apply only while this is active and inside its dates. */
export const promotion: Promotion = {
  active: true,
  name: "THE ALPHA PERFORMANCE SALE",
  startsAt: null,
  endsAt: null,
};

/** Demonstration code; replace with the business's real codes. */
export const discountCodes: DiscountCode[] = [{ code: "ALPHA10", percent: 10, active: true }];
