import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

export function RouteNotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="eyebrow text-gold">Not found</p>
      <h1 className="mt-4 font-display text-5xl font-medium">This page isn't part of ALPHA</h1>
      <p className="mt-4 text-taupe">The product or collection may have moved or been retired.</p>
      <Link to="/collections/$slug" params={{ slug: "all" }} className="btn-gold mt-8">
        Shop all products
      </Link>
    </div>
  );
}

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="font-display text-5xl font-medium">This page didn't load</h1>
      <p className="mt-4 text-taupe">Something went wrong. Please try again.</p>
      <button
        type="button"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
        className="btn-gold mt-8"
      >
        Try again
      </button>
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="mx-auto max-w-3xl px-5 pt-14 text-center sm:px-8 lg:pt-20">
      <p className="eyebrow text-gold">{eyebrow}</p>
      <h1 className="mt-4 font-display text-5xl font-medium leading-none sm:text-6xl">{title}</h1>
      {intro && <p className="mx-auto mt-5 max-w-xl text-taupe">{intro}</p>}
      <div className="gold-rule mx-auto mt-10 max-w-40" />
    </header>
  );
}
