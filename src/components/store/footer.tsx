import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { storeSettings } from "@/data/store-settings";

import { Logo } from "./logo";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "invalid" | "demo">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setState(EMAIL.test(email.trim()) ? "demo" : "invalid");
  };

  return (
    <form onSubmit={submit} noValidate className="max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          placeholder="Enter your email address"
          aria-invalid={state === "invalid"}
          aria-describedby="newsletter-status"
          className="field"
        />
        <button type="submit" className="btn-gold shrink-0">
          Join ALPHA
        </button>
      </div>
      <p id="newsletter-status" role="status" className="mt-3 min-h-5 text-xs text-taupe">
        {state === "invalid" && (
          <span className="text-destructive">Please enter a valid email address.</span>
        )}
        {state === "demo" &&
          (storeSettings.newsletterConnected
            ? "Thank you — you're on the list."
            : "Demonstration only: sign-ups aren't connected to a mailing list yet, so your email was not saved.")}
      </p>
    </form>
  );
}

const shop = [
  ["men", "Shop Men"],
  ["women", "Shop Women"],
  ["sportswear", "Sportswear"],
  ["innerwear", "Performance Innerwear"],
  ["new-arrivals", "New Arrivals"],
  ["sale", "Sale"],
] as const;

const help = [
  ["faq", "FAQs"],
  ["shipping", "Shipping Policy"],
  ["returns", "Return & Exchange Policy"],
  ["privacy", "Privacy Policy"],
  ["terms", "Terms & Conditions"],
] as const;

const linkClass = "text-sm text-taupe transition-colors hover:text-gold";
const headingClass = "eyebrow text-gold";

export function Footer() {
  return (
    <footer className="bg-obsidian">
      <div className="gold-rule" />
      <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <Logo />
            <p className="eyebrow mt-5 text-taupe">Live bolder • Wear ALPHA</p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-taupe">
              Elevated sportswear and performance innerwear for those who move with purpose —
              and refuse to blend in.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium tracking-wide sm:text-4xl">
              Enter the ALPHA Circle
            </h2>
            <p className="mt-3 mb-6 max-w-md text-sm leading-relaxed text-taupe">
              Be first to discover new drops, exclusive offers, and the next generation of
              performance essentials.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="gold-rule my-12 opacity-50" />

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <nav aria-label="Shop">
            <h2 className={headingClass}>Shop</h2>
            <ul className="mt-5 space-y-3">
              {shop.map(([slug, label]) => (
                <li key={slug}>
                  <Link to="/collections/$slug" params={{ slug }} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className={headingClass}>ALPHA</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/about" className={linkClass}>
                  About ALPHA
                </Link>
              </li>
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/account" className={linkClass}>
                  Account
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className={linkClass}>
                  Wishlist
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Help">
            <h2 className={headingClass}>Help</h2>
            <ul className="mt-5 space-y-3">
              {help.map(([topic, label]) => (
                <li key={topic}>
                  <Link to="/help/$topic" params={{ topic }} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={headingClass}>Customer care</h2>
            <ul className="mt-5 space-y-3 text-sm text-taupe">
              <li className="break-words">{storeSettings.phone}</li>
              <li className="break-words">{storeSettings.email}</li>
              <li className="break-words">{storeSettings.hours}</li>
              {storeSettings.social.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer" className={linkClass}>
                      {s.label}
                    </a>
                  ) : (
                    <span>
                      {s.label}: [ENTER LINK]
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="gold-rule my-10 opacity-50" />

        <div className="flex flex-col gap-3 text-xs text-taupe sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ALPHA. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">Currency: INR ₹</p>
        </div>
        {storeSettings.demoContent && (
          <p className="mt-6 text-xs leading-relaxed text-taupe/80">
            Prices, offers, stock levels and photography on this site are demonstration content
            awaiting confirmation by ALPHA.
          </p>
        )}
      </div>
    </footer>
  );
}
