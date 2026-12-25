import Link from "next/link";
import { Logo } from "@/components/Logo";
import { products } from "@/lib/products";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-full py-2 pl-5 pr-2 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]"
      >
        <Link href="/" aria-label="Fortiqo home">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-0.5 md:flex">
          {products.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="rounded-full px-3 py-1.5 text-sm text-ink-2 transition-colors hover:bg-white/5 hover:text-ink"
              >
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link
            href="/#products"
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-[#120a04] transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
          >
            Explore products
          </Link>
          <details className="group relative md:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full border border-line-strong text-ink [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" className="group-open:hidden" />
                <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" className="hidden group-open:block" />
              </svg>
            </summary>
            <ul className="glass absolute right-0 top-12 w-56 rounded-2xl p-2">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="flex justify-between rounded-xl px-3 py-2.5 text-sm text-ink-2 hover:bg-white/5 hover:text-ink"
                  >
                    {product.name}
                    <span className="text-ink-3">→</span>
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
