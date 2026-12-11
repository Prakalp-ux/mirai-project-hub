import activeTrunks from "@/assets/active-trunks.jpg.asset.json";
import aeroTee from "@/assets/aero-tee.jpg.asset.json";
import boxerBriefs from "@/assets/boxer-briefs.jpg.asset.json";
import boyshorts from "@/assets/boyshorts.jpg.asset.json";
import coreTop from "@/assets/core-top.jpg.asset.json";
import fabric from "@/assets/fabric.jpg.asset.json";
import flexLeggings from "@/assets/flex-leggings.jpg.asset.json";
import flowLeggings from "@/assets/flow-leggings.jpg.asset.json";
import motionShorts from "@/assets/motion-shorts.jpg.asset.json";
import pulseCrop from "@/assets/pulse-crop.jpg.asset.json";
import sculptBra from "@/assets/sculpt-bra.jpg.asset.json";
import seamlessBriefs from "@/assets/seamless-briefs.jpg.asset.json";
import velocityShorts from "@/assets/velocity-shorts.jpg.asset.json";

import { variantKey, type Product, type ProductColor } from "./types";

/**
 * The single source for the catalogue. Names, prices, sizes, stock, badges and images are
 * demonstration content until the business confirms them; edit them here and every page follows.
 */
const OBSIDIAN: ProductColor = { name: "Obsidian", swatch: "#0b0b0a" };
const BRONZE: ProductColor = { name: "Bronze", swatch: "#8e633a" };
const TAUPE: ProductColor = { name: "Taupe", swatch: "#a99b88" };
const IVORY: ProductColor = { name: "Ivory", swatch: "#f5efe5" };

const APPAREL = ["S", "M", "L", "XL", "XXL"];
const WOMENS = ["XS", "S", "M", "L", "XL"];

/** 12 units per variant unless listed as sold out ("Colour/Size"). */
function stock(colors: ProductColor[], sizes: string[], soldOut: string[] = []) {
  const inventory: Record<string, number> = {};
  for (const color of colors) {
    for (const size of sizes) {
      const key = variantKey(color.name, size);
      inventory[key] = soldOut.includes(key) ? 0 : 12;
    }
  }
  return inventory;
}

export const products: Product[] = [
  {
    slug: "aero-performance-tee",
    name: "ALPHA AERO Performance Tee",
    gender: "men",
    type: "sportswear",
    category: "Men's Sportswear",
    price: 1499,
    compareAt: 1999,
    badge: "BESTSELLER",
    description: "Lightweight, breathable training T-shirt designed for everyday workouts.",
    images: [aeroTee.url, fabric.url],
    colors: [OBSIDIAN, BRONZE],
    sizes: APPAREL,
    inventory: stock([OBSIDIAN, BRONZE], APPAREL, ["Bronze/XXL"]),
    isNew: false,
    bestseller: true,
    essential: true,
    addedAt: "2026-09-01",
  },
  {
    slug: "core-compression-top",
    name: "ALPHA CORE Compression Top",
    gender: "men",
    type: "sportswear",
    category: "Men's Sportswear",
    price: 1799,
    compareAt: 2299,
    badge: "PERFORMANCE",
    description:
      "A supportive, stretch-fit top designed for training and high-intensity movement.",
    images: [coreTop.url, fabric.url],
    colors: [OBSIDIAN],
    sizes: APPAREL,
    inventory: stock([OBSIDIAN], APPAREL),
    isNew: false,
    bestseller: false,
    essential: false,
    addedAt: "2026-09-10",
  },
  {
    slug: "motion-training-shorts",
    name: "ALPHA MOTION Training Shorts",
    gender: "men",
    type: "sportswear",
    category: "Men's Sportswear",
    price: 1299,
    compareAt: 1699,
    badge: "NEW ARRIVAL",
    description: "Lightweight training shorts with a flexible fit and practical pockets.",
    images: [motionShorts.url, fabric.url],
    colors: [OBSIDIAN, TAUPE],
    sizes: APPAREL,
    inventory: stock([OBSIDIAN, TAUPE], APPAREL, ["Taupe/S"]),
    isNew: true,
    bestseller: false,
    essential: true,
    addedAt: "2026-11-20",
  },
  {
    slug: "flex-performance-leggings",
    name: "ALPHA FLEX Performance Leggings",
    gender: "men",
    type: "sportswear",
    category: "Men's Sportswear",
    price: 1899,
    compareAt: 2499,
    description: "Stretch performance tights for running, training, and layering.",
    images: [flexLeggings.url, fabric.url],
    colors: [OBSIDIAN],
    sizes: APPAREL,
    inventory: stock([OBSIDIAN], APPAREL, ["Obsidian/XXL"]),
    isNew: false,
    bestseller: false,
    essential: false,
    addedAt: "2026-10-05",
  },
  {
    slug: "second-skin-boxer-briefs",
    name: "ALPHA SECOND SKIN Boxer Briefs",
    gender: "men",
    type: "innerwear",
    category: "Men's Innerwear",
    price: 699,
    compareAt: 899,
    badge: "EVERYDAY ESSENTIAL",
    description: "Soft, supportive boxer briefs designed for comfort and movement.",
    images: [boxerBriefs.url, fabric.url],
    colors: [OBSIDIAN, BRONZE],
    sizes: APPAREL,
    inventory: stock([OBSIDIAN, BRONZE], APPAREL),
    isNew: false,
    bestseller: true,
    essential: true,
    addedAt: "2026-08-15",
  },
  {
    slug: "active-performance-trunks",
    name: "ALPHA ACTIVE Performance Trunks",
    gender: "men",
    type: "innerwear",
    category: "Men's Innerwear",
    price: 799,
    compareAt: 999,
    description: "Lightweight, breathable trunks with a comfortable waistband.",
    images: [activeTrunks.url, fabric.url],
    colors: [OBSIDIAN],
    sizes: APPAREL,
    inventory: stock([OBSIDIAN], APPAREL),
    isNew: false,
    bestseller: false,
    essential: false,
    addedAt: "2026-08-20",
  },
  {
    slug: "sculpt-sports-bra",
    name: "ALPHA SCULPT Sports Bra",
    gender: "women",
    type: "sportswear",
    category: "Women's Sportswear",
    price: 1599,
    compareAt: 1999,
    badge: "BESTSELLER",
    description: "A supportive sports bra with a clean, athletic silhouette.",
    images: [sculptBra.url, fabric.url],
    colors: [OBSIDIAN, IVORY],
    sizes: WOMENS,
    inventory: stock([OBSIDIAN, IVORY], WOMENS, ["Ivory/XS"]),
    isNew: false,
    bestseller: true,
    essential: true,
    addedAt: "2026-09-05",
  },
  {
    slug: "flow-high-waist-leggings",
    name: "ALPHA FLOW High-Waist Leggings",
    gender: "women",
    type: "sportswear",
    category: "Women's Sportswear",
    price: 1899,
    compareAt: 2499,
    badge: "NEW ARRIVAL",
    description: "Stretch leggings designed for training, yoga, and everyday movement.",
    images: [flowLeggings.url, fabric.url],
    colors: [OBSIDIAN, BRONZE],
    sizes: WOMENS,
    inventory: stock([OBSIDIAN, BRONZE], WOMENS),
    isNew: true,
    bestseller: false,
    essential: true,
    addedAt: "2026-11-25",
  },
  {
    slug: "pulse-training-crop",
    name: "ALPHA PULSE Training Crop",
    gender: "women",
    type: "sportswear",
    category: "Women's Sportswear",
    price: 1299,
    compareAt: 1699,
    description: "A sleek training crop designed for a flexible and comfortable fit.",
    images: [pulseCrop.url, fabric.url],
    colors: [OBSIDIAN],
    sizes: WOMENS,
    inventory: stock([OBSIDIAN], WOMENS),
    isNew: false,
    bestseller: false,
    essential: false,
    addedAt: "2026-10-12",
  },
  {
    slug: "velocity-running-shorts",
    name: "ALPHA VELOCITY Running Shorts",
    gender: "women",
    type: "sportswear",
    category: "Women's Sportswear",
    price: 1199,
    compareAt: 1599,
    description: "Lightweight running shorts built for ease of movement.",
    images: [velocityShorts.url, fabric.url],
    colors: [OBSIDIAN, TAUPE],
    sizes: WOMENS,
    inventory: stock([OBSIDIAN, TAUPE], WOMENS, ["Taupe/XL"]),
    isNew: false,
    bestseller: false,
    essential: true,
    addedAt: "2026-10-18",
  },
  {
    slug: "seamless-performance-briefs",
    name: "ALPHA SEAMLESS Performance Briefs",
    gender: "women",
    type: "innerwear",
    category: "Women's Innerwear",
    price: 599,
    compareAt: 799,
    description:
      "Seamless everyday underwear designed to reduce visible lines and improve comfort.",
    images: [seamlessBriefs.url, fabric.url],
    colors: [OBSIDIAN, TAUPE],
    sizes: WOMENS,
    inventory: stock([OBSIDIAN, TAUPE], WOMENS),
    isNew: false,
    bestseller: false,
    essential: false,
    addedAt: "2026-08-25",
  },
  {
    slug: "second-skin-performance-boyshorts",
    name: "ALPHA SECOND SKIN Performance Boyshorts",
    gender: "women",
    type: "innerwear",
    category: "Women's Innerwear",
    price: 699,
    compareAt: 899,
    description: "Soft, stretchable performance underwear with a smooth, supportive fit.",
    images: [boyshorts.url, fabric.url],
    colors: [OBSIDIAN],
    sizes: WOMENS,
    inventory: stock([OBSIDIAN], WOMENS),
    isNew: false,
    bestseller: false,
    essential: false,
    addedAt: "2026-08-28",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export type HiddenFilter = "gender" | "type" | "sale";

export interface Collection {
  slug: string;
  title: string;
  blurb: string;
  filter: (p: Product) => boolean;
  /** Filters that make no sense inside this collection. */
  hide: HiddenFilter[];
}

const hasSalePrice = (p: Product) => p.compareAt !== undefined && p.compareAt > p.price;

export const collections: Collection[] = [
  { slug: "all", title: "Shop All", blurb: "Every ALPHA piece, in one place.", filter: () => true, hide: [] },
  { slug: "new-arrivals", title: "New Arrivals", blurb: "The latest additions to the ALPHA line.", filter: (p) => p.isNew, hide: [] },
  { slug: "men", title: "Men's Collection", blurb: "Sportswear and innerwear built around how you move.", filter: (p) => p.gender === "men", hide: ["gender"] },
  { slug: "women", title: "Women's Collection", blurb: "Training pieces and essentials with a clean, athletic line.", filter: (p) => p.gender === "women", hide: ["gender"] },
  { slug: "sportswear", title: "Sportswear", blurb: "Engineered for movement. Elevated by design.", filter: (p) => p.type === "sportswear", hide: ["type"] },
  { slug: "innerwear", title: "Performance Innerwear", blurb: "Your first layer. Your strongest foundation.", filter: (p) => p.type === "innerwear", hide: ["type"] },
  { slug: "mens-sportswear", title: "Men's Sportswear", blurb: "Tees, tops, shorts and tights for training.", filter: (p) => p.gender === "men" && p.type === "sportswear", hide: ["gender", "type"] },
  { slug: "womens-sportswear", title: "Women's Sportswear", blurb: "Sports bras, leggings, crops and shorts.", filter: (p) => p.gender === "women" && p.type === "sportswear", hide: ["gender", "type"] },
  { slug: "mens-innerwear", title: "Men's Innerwear", blurb: "Boxer briefs and trunks made for comfort in motion.", filter: (p) => p.gender === "men" && p.type === "innerwear", hide: ["gender", "type"] },
  { slug: "womens-innerwear", title: "Women's Innerwear", blurb: "Seamless essentials that move with you.", filter: (p) => p.gender === "women" && p.type === "innerwear", hide: ["gender", "type"] },
  { slug: "essentials", title: "Training Essentials", blurb: "Versatile staples for the gym and every day.", filter: (p) => p.essential, hide: [] },
  { slug: "bestsellers", title: "Bestsellers", blurb: "The pieces our community reaches for first.", filter: (p) => p.bestseller, hide: [] },
  { slug: "sale", title: "The ALPHA Performance Sale", blurb: "Selected sportswear and performance essentials at promotional prices.", filter: hasSalePrice, hide: ["sale"] },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
