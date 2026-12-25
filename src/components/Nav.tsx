import Link from "next/link";
import { Logo, Mark } from "@/components/Logo";
import { products } from "@/lib/products";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-3">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-2xl py-2 pl-3 pr-2 shadow-[0_8px_30px_-18px_rgba(21,19,15,0.35)]"
      >
        <Link href="/" aria-label="Fortiqo home" className="rounded-xl px-1">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {products.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="group flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-sunk hover:text-ink"
              >
                <Mark name={product.slug} className="h-4 w-4" />
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link
            href="/#products"
            className="hidden rounded-xl bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent sm:inline-flex"
          >
            Explore products
          </Link>
          <details className="group relative lg:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-xl border border-line-strong text-ink [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" className="group-open:hidden" />
                <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" className="hidden group-open:block" />
              </svg>
            </summary>
            <ul className="card absolute right-0 top-12 w-60 rounded-2xl p-2">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-2 hover:bg-sunk hover:text-ink"
                  >
                    <Mark name={product.slug} className="h-5 w-5" />
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
