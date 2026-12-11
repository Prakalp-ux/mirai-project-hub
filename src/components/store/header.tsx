import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { products } from "@/data/products";
import { promotion } from "@/data/store-settings";
import { matchesQuery } from "@/lib/listing";
import { formatINR, getPricing, maxDiscount } from "@/lib/pricing";
import { useShop } from "@/lib/shop";
import { cn } from "@/lib/utils";

import { Logo } from "./logo";

const NAV = [
  { label: "New Arrivals", slug: "new-arrivals" },
  { label: "Men", slug: "men" },
  { label: "Women", slug: "women" },
  { label: "Sportswear", slug: "sportswear" },
  { label: "Innerwear", slug: "innerwear" },
  { label: "Sale", slug: "sale" },
];

export function AnnouncementBar() {
  const { promoActive } = useShop();
  const percent = maxDiscount(products, promoActive);
  return (
    <div className="bg-gold-gradient px-4 py-2 text-center text-[0.62rem] font-bold tracking-[0.22em] text-obsidian uppercase">
      {promoActive && percent > 0 ? (
        <Link to="/collections/$slug" params={{ slug: "sale" }} className="hover:underline">
          {promotion.name} — up to {percent}% off select styles
        </Link>
      ) : (
        <span>Live bolder • Wear ALPHA</span>
      )}
    </div>
  );
}

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const { promoActive } = useShop();
  const term = q.trim();
  const matches = term ? products.filter((p) => matchesQuery(p, term)) : [];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!term) return;
    onOpenChange(false);
    void navigate({ to: "/search", search: { q: term } });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[8vh] max-h-[84vh] max-w-xl translate-y-0 overflow-y-auto border-border bg-charcoal">
        <DialogTitle className="font-display text-3xl font-medium">Search ALPHA</DialogTitle>
        <DialogDescription className="text-taupe">
          Search by product name, category or description.
        </DialogDescription>
        <form onSubmit={submit} role="search" className="flex gap-2">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <input
            id="site-search"
            type="search"
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try “leggings” or “innerwear”"
            className="field"
          />
          <button type="submit" className="btn-gold px-5">
            Search
          </button>
        </form>
        {term && (
          <div aria-live="polite">
            {matches.length === 0 ? (
              <p className="py-4 text-sm text-taupe">
                Nothing matches “{term}”. Try a different word, or browse all products.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {matches.slice(0, 5).map((p) => (
                  <li key={p.slug}>
                    <Link
                      to="/product/$slug"
                      params={{ slug: p.slug }}
                      onClick={() => onOpenChange(false)}
                      className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 py-3 hover:text-gold"
                    >
                      <img
                        src={p.images[0]}
                        alt=""
                        width={96}
                        height={120}
                        className="aspect-[4/5] w-12 object-cover"
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-display text-lg">{p.name}</span>
                        <span className="block text-xs text-taupe">{p.category}</span>
                      </span>
                      <span className="text-sm">{formatINR(getPricing(p, promoActive).current)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

const iconBtn =
  "relative grid size-11 place-items-center text-ivory transition-colors hover:text-gold";

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { count, ready, setCartOpen, wishlist } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = pathname !== "/" || scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-500",
        solid ? "border-border bg-obsidian" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto grid h-16 max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-6 lg:h-20 lg:px-10">
        <div className="flex items-center">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className={cn(iconBtn, "lg:hidden")}
          >
            <Menu className="size-5" />
          </button>
          <Link to="/" aria-label="ALPHA home" className="hidden lg:inline-flex">
            <Logo />
          </Link>
        </div>

        <div className="flex items-center justify-center">
          <Link to="/" aria-label="ALPHA home" className="lg:hidden">
            <Logo compact />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {NAV.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/collections/$slug"
                    params={{ slug: item.slug }}
                    className={cn(
                      "link-underline text-[0.68rem] font-semibold tracking-[0.24em] uppercase transition-colors hover:text-gold",
                      item.slug === "sale" ? "text-gold" : "text-ivory",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center justify-end">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
            className={iconBtn}
          >
            <Search className="size-5" />
          </button>
          <Link to="/account" aria-label="Account" className={cn(iconBtn, "hidden lg:grid")}>
            <User className="size-5" />
          </Link>
          <Link
            to="/wishlist"
            aria-label={`Wishlist${ready && wishlist.length ? `, ${wishlist.length} saved` : ""}`}
            className={cn(iconBtn, "hidden lg:grid")}
          >
            <Heart className="size-5" />
            {ready && wishlist.length > 0 && (
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-gold" />
            )}
          </Link>
          <button
            type="button"
            aria-label={`Shopping bag, ${ready ? count : 0} ${count === 1 ? "item" : "items"}`}
            onClick={() => setCartOpen(true)}
            className={iconBtn}
          >
            <ShoppingBag className="size-5" />
            {ready && count > 0 && (
              <span
                key={count}
                data-testid="cart-count"
                className="animate-pop absolute right-0.5 top-1 grid min-w-4.5 place-items-center rounded-full bg-gold px-1 text-[0.62rem] font-bold leading-[1.125rem] text-obsidian"
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="flex w-[86%] flex-col border-border bg-obsidian sm:max-w-sm">
          <SheetHeader className="text-left">
            <SheetTitle>
              <Logo compact />
            </SheetTitle>
            <SheetDescription className="eyebrow text-taupe">Live bolder • Wear ALPHA</SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile" className="mt-4 flex-1 overflow-y-auto">
            <ul className="divide-y divide-border">
              {NAV.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/collections/$slug"
                    params={{ slug: item.slug }}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block py-4 font-display text-2xl",
                      item.slug === "sale" ? "text-gold" : "text-ivory",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/collections/$slug"
                  params={{ slug: "all" }}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 font-display text-2xl"
                >
                  Shop All
                </Link>
              </li>
            </ul>
            <ul className="mt-6 space-y-1 text-xs font-semibold tracking-[0.22em] text-taupe uppercase">
              {(
                [
                  ["/wishlist", "Wishlist"],
                  ["/account", "Account"],
                  ["/about", "About ALPHA"],
                  ["/contact", "Contact"],
                ] as const
              ).map(([to, label]) => (
                <li key={to}>
                  <Link to={to} onClick={() => setMenuOpen(false)} className="block py-3 hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>

      {searchOpen && <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />}
    </header>
  );
}
