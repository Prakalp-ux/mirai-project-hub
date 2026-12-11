import { Link } from "@tanstack/react-router";
import { Activity, ArrowRight, CalendarCheck, Feather, Gem } from "lucide-react";

import boxerBriefs from "@/assets/boxer-briefs.jpg.asset.json";
import coreTop from "@/assets/core-top.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import motionShorts from "@/assets/motion-shorts.jpg.asset.json";
import sale from "@/assets/sale.jpg.asset.json";
import sculptBra from "@/assets/sculpt-bra.jpg.asset.json";
import seamlessBriefs from "@/assets/seamless-briefs.jpg.asset.json";
import story from "@/assets/story.jpg.asset.json";
import { products } from "@/data/products";
import { promotion } from "@/data/store-settings";
import { maxDiscount } from "@/lib/pricing";
import { useShop } from "@/lib/shop";

import { Emblem } from "./logo";
import { ProductGrid } from "./product-card";
import { Reveal } from "./reveal";

const shell = "mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-10";

export function HeroSection() {
  return (
    <section className="relative isolate -mt-16 flex min-h-[100svh] items-end overflow-hidden lg:-mt-20 lg:items-center">
      <img
        src={hero.url}
        alt="An athlete in black ALPHA training wear standing between dark marble columns beside a classical statue"
        fetchPriority="high"
        width={1792}
        height={1008}
        className="animate-drift absolute inset-0 -z-20 size-full object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-obsidian/55 to-obsidian/20 lg:bg-linear-to-r lg:from-obsidian lg:via-obsidian/70 lg:to-transparent" />
      <div className={`${shell} w-full pb-14 pt-[46svh] lg:py-32`}>
        <div className="max-w-2xl">
          <p className="eyebrow animate-rise text-gold">The new era of performance</p>
          <h1
            className="animate-rise mt-6 font-display text-[2.9rem] font-medium leading-[0.98] sm:text-7xl xl:text-[5.5rem]"
            style={{ animationDelay: "120ms" }}
          >
            It's the luxury.
            <br />
            It's us.
            <br />
            <span className="text-gold-gradient italic">It's Gen Z time.</span>
          </h1>
          <p
            className="animate-rise mt-6 max-w-md text-base leading-relaxed text-ivory/80 sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Engineered for movement. Designed for confidence. Made for those who never settle.
          </p>
          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "360ms" }}
          >
            <Link to="/collections/$slug" params={{ slug: "men" }} className="btn-gold">
              Shop men
            </Link>
            <Link to="/collections/$slug" params={{ slug: "women" }} className="btn-line">
              Shop women
            </Link>
            <Link
              to="/collections/$slug"
              params={{ slug: "innerwear" }}
              className="link-underline ml-2 inline-flex min-h-11 items-center gap-2 text-[0.68rem] font-semibold tracking-[0.24em] text-ivory uppercase"
            >
              Explore innerwear <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const categories = [
  {
    slug: "men",
    title: "Men's Performance",
    text: "Technical T-shirts, compression tops, training shorts, and innerwear.",
    cta: "Explore men",
    image: coreTop.url,
    alt: "Man wearing a black ALPHA compression top",
  },
  {
    slug: "women",
    title: "Women's Performance",
    text: "Sports bras, leggings, crop tops, training shorts, and innerwear.",
    cta: "Explore women",
    image: sculptBra.url,
    alt: "Woman wearing a black ALPHA sports bra and leggings",
  },
  {
    slug: "innerwear",
    title: "Performance Innerwear",
    text: "Men's boxers, briefs, women's sports underwear, and seamless performance essentials.",
    cta: "Discover innerwear",
    image: boxerBriefs.url,
    alt: "Folded ALPHA boxer briefs on dark marble",
  },
  {
    slug: "essentials",
    title: "Training Essentials",
    text: "Lightweight layers, everyday activewear, and versatile gym staples.",
    cta: "Shop essentials",
    image: motionShorts.url,
    alt: "Man wearing black ALPHA training shorts",
  },
];

export function CategoryGrid() {
  return (
    <section className={`${shell} py-20 lg:py-28`}>
      <Reveal className="max-w-xl">
        <p className="eyebrow text-gold">Collections</p>
        <h2 className="mt-4 font-display text-5xl font-medium leading-none sm:text-6xl">
          Find your edge
        </h2>
        <p className="mt-4 text-taupe">Every movement deserves a better fit.</p>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.slug} delay={i * 90} className={i % 2 === 1 ? "lg:mt-12" : ""}>
            <Link
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="group relative block aspect-[3/4] overflow-hidden bg-charcoal"
            >
              <img
                src={c.image}
                alt={c.alt}
                loading="lazy"
                width={1152}
                height={1440}
                className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <h3 className="font-display text-2xl leading-tight sm:text-3xl">{c.title}</h3>
                <p className="mt-2 hidden text-sm leading-relaxed text-ivory/75 sm:block">{c.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] font-bold tracking-[0.22em] text-gold uppercase">
                  {c.cta}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function FeaturedProducts() {
  return (
    <section className="border-y border-border bg-charcoal/40">
      <div className={`${shell} py-20 lg:py-28`}>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-gold">Featured</p>
            <h2 className="mt-4 font-display text-5xl font-medium leading-none sm:text-6xl">
              The ALPHA Edit
            </h2>
            <p className="mt-4 text-taupe">Performance essentials. Elevated.</p>
          </div>
          <Link to="/collections/$slug" params={{ slug: "all" }} className="btn-line">
            Shop all products
          </Link>
        </Reveal>
        <div className="mt-14">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}

export function SaleCampaign() {
  const { promoActive } = useShop();
  const percent = maxDiscount(products, promoActive);
  if (!promoActive || percent === 0) return null;
  const ends = promotion.endsAt
    ? new Date(promotion.endsAt).toLocaleDateString("en-IN", { dateStyle: "long" })
    : null;
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={sale.url}
        alt="An athlete in a black ALPHA sports bra and leggings striding past a dark marble wall"
        loading="lazy"
        width={1792}
        height={1008}
        className="absolute inset-0 -z-20 size-full object-cover object-[22%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-obsidian/70 to-obsidian/30 lg:bg-linear-to-l lg:from-obsidian lg:via-obsidian/75 lg:to-transparent" />
      <div className={`${shell} flex justify-end pb-16 pt-[22rem] sm:pt-[26rem] lg:py-32`}>
        <Reveal className="w-full max-w-xl border border-gold/60 p-2">
          <div className="border border-gold/25 px-6 py-10 text-center sm:px-12 sm:py-14">
            <Emblem className="mx-auto size-10" />
            <p className="eyebrow mt-6 text-gold">{promotion.name}</p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-none sm:text-7xl">
              Own your edge.
            </h2>
            <p className="text-gold-gradient mt-6 font-display text-6xl font-semibold leading-none sm:text-8xl">
              Up to {percent}% off
            </p>
            <p className="mx-auto mt-5 max-w-xs text-sm text-ivory/80">
              On selected sportswear and performance essentials.
            </p>
            {ends && <p className="mt-2 text-xs text-taupe">Offer ends {ends}.</p>}
            <div className="gold-rule mx-auto my-7 max-w-32" />
            <p className="eyebrow text-ivory">Your next level starts here.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/collections/$slug" params={{ slug: "sale" }} className="btn-gold">
                Shop the sale
              </Link>
              <Link to="/collections/$slug" params={{ slug: "bestsellers" }} className="btn-line">
                Explore bestsellers
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InnerwearFeature() {
  return (
    <section className={`${shell} py-20 lg:py-28`}>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow text-gold">Performance innerwear</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] sm:text-6xl">
            Your first layer.
            <br />
            <span className="italic text-gold-gradient">Your strongest foundation.</span>
          </h2>
          <p className="mt-6 max-w-md text-taupe">Performance-driven comfort that moves with you.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/collections/$slug" params={{ slug: "mens-innerwear" }} className="btn-gold">
              Men's innerwear
            </Link>
            <Link to="/collections/$slug" params={{ slug: "womens-innerwear" }} className="btn-line">
              Women's innerwear
            </Link>
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2" delay={120}>
          <div className="relative">
            <img
              src={seamlessBriefs.url}
              alt="ALPHA seamless performance briefs in black and taupe on dark marble"
              loading="lazy"
              width={1152}
              height={1440}
              className="aspect-[5/4] w-full object-cover"
            />
            <div className="pointer-events-none absolute -bottom-4 -left-4 hidden h-2/3 w-2/3 border border-gold/40 lg:block" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BrandStory() {
  return (
    <section className="border-y border-border bg-charcoal/40">
      <div className={`${shell} grid items-center gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:py-28`}>
        <Reveal>
          <div className="relative lg:-mt-40">
            <img
              src={story.url}
              alt="An athlete tying back her hair before training, lit by warm bronze light"
              loading="lazy"
              width={1152}
              height={1440}
              className="aspect-[4/5] w-full object-cover shadow-(--shadow-gold)"
            />
            <div className="pointer-events-none absolute -right-4 -top-4 hidden h-1/2 w-1/2 border border-gold/40 lg:block" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow text-gold">The ALPHA standard</p>
          <h2 className="mt-5 font-display text-5xl font-medium leading-none sm:text-7xl">
            More than a brand.
            <br />
            <span className="italic text-gold-gradient">A generation.</span>
          </h2>
          <p className="mt-7 max-w-lg leading-relaxed text-ivory/80">
            ALPHA exists for those who move with purpose. We bring performance-driven essentials
            and modern athletic style together in pieces designed to help you feel confident, move
            freely, and show up as your strongest self.
          </p>
          <p className="eyebrow mt-8 text-taupe">Live bolder • Wear ALPHA</p>
          <Link to="/about" className="btn-line mt-8">
            Discover the ALPHA standard
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const benefits = [
  { icon: Activity, title: "Built to move", text: "Apparel designed around freedom of movement." },
  { icon: Feather, title: "Comfort first", text: "Fit and comfort for training and everyday wear." },
  {
    icon: CalendarCheck,
    title: "Made for your routine",
    text: "Essentials for workouts, running, recovery, and daily life.",
  },
  {
    icon: Gem,
    title: "Your style. Your edge.",
    text: "A modern athletic aesthetic with a premium finish.",
  },
];

export function BenefitsStrip() {
  return (
    <section className={`${shell} py-20`}>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {benefits.map((b, i) => (
          <li key={b.title}>
            <Reveal delay={i * 80}>
              <b.icon className="size-7 text-bronze" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="eyebrow mt-5 text-ivory">{b.title}</h3>
              <p className="mt-3 max-w-56 text-sm leading-relaxed text-taupe">{b.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="border-t border-border">
      <Reveal className={`${shell} py-24 text-center lg:py-32`}>
        <Emblem className="mx-auto size-12" />
        <h2 className="mt-8 font-display text-5xl font-medium leading-none sm:text-7xl">
          Your standard. <span className="italic text-gold-gradient">Your ALPHA.</span>
        </h2>
        <p className="eyebrow mt-6 text-taupe">More than a brand. A generation.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/collections/$slug" params={{ slug: "all" }} className="btn-gold">
            Shop the collection
          </Link>
          <Link to="/contact" className="btn-line">
            Need help? Talk to ALPHA.
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
